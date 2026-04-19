#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = [
#   "python-pptx>=1.0",
#   "Pillow>=10.0",
#   "pymupdf>=1.26",
# ]
# ///
"""pptx から本文テキスト・スピーカーノート・画像を staging 領域に抽出する．

詳細仕様は `.claude/skills/create-portfolio/SKILL.md` §12.5 を参照．

Usage:
    uv run .claude/skills/create-portfolio/extract_pptx.py <pptx-path> [--repo-root <path>]

依存（python-pptx / Pillow / pymupdf）は PEP 723 インラインメタデータ経由で uv が
自動解決する．

出力先: slide/.extracted/{event-dir}/{pptx-stem}/
  ├── text.md           # スライド順に ## Slide NN: {title} / ### Body / ### Notes
  ├── images/           # {pptx-stem}_NN.{ext} 連番命名・長辺 1600px・PNG→JPEG Q85 へ正規化
  ├── image_map.md      # slide → 抽出画像 → 周辺本文テキスト抜粋の対応表
  ├── slides/           # pptx と並置された {pptx-stem}.pdf があれば各ページを
  │                     # slide_NN.jpg として長辺 1600px で書き出し
  ├── slides_map.md     # slide → 合成画像ファイル → タイトル の対応表
  ├── exclusion_log.md  # 正規化失敗・Pillow で開けない形式等の除外記録
  └── .excluded/        # 上記除外ファイルの原本退避先
"""
from __future__ import annotations

import argparse
import io
import sys
from pathlib import Path

try:
    from pptx import Presentation
except ImportError:
    sys.exit(
        "python-pptx が未導入です．uv で起動してください:\n"
        "  uv run .claude/skills/create-portfolio/extract_pptx.py <pptx-path>"
    )

try:
    from PIL import Image
except ImportError:
    sys.exit(
        "Pillow が未導入です．uv で起動してください:\n"
        "  uv run .claude/skills/create-portfolio/extract_pptx.py <pptx-path>"
    )


MAX_LONG_SIDE = 1600
JPEG_QUALITY = 85
UNSUPPORTED_VECTOR_EXTS = {"emf", "wmf", "svg", "eps"}

# MSO_SHAPE_TYPE
SHAPE_TYPE_PICTURE = 13
SHAPE_TYPE_GROUP = 6


def slide_title(slide) -> str:
    """スライドのタイトル placeholder を取得．無ければ先頭の text フレームの 1 行目で代替"""
    if slide.shapes.title is not None:
        t = slide.shapes.title.text_frame.text.strip()
        if t:
            return t.splitlines()[0][:80]
    for shape in slide.shapes:
        if shape.has_text_frame:
            t = shape.text_frame.text.strip()
            if t:
                return t.splitlines()[0][:80]
    return ""


def iter_non_title_text_frames(slide):
    for shape in slide.shapes:
        if not shape.has_text_frame:
            continue
        if shape == slide.shapes.title:
            continue
        yield shape.text_frame


def iter_pictures(shapes):
    """picture shape を走査．グループは再帰して内部も拾う"""
    for shape in shapes:
        if shape.shape_type == SHAPE_TYPE_PICTURE:
            yield shape
        elif shape.shape_type == SHAPE_TYPE_GROUP:
            yield from iter_pictures(shape.shapes)


def normalize_image(blob: bytes, ext: str) -> tuple[bytes, str]:
    """長辺 1600px 以下へリサイズし，PNG は JPEG へ変換する．
    戻り値: (正規化後バイト列, 最終拡張子)
    """
    ext = ext.lower().lstrip(".")
    img = Image.open(io.BytesIO(blob))
    img.load()

    w, h = img.size
    long_side = max(w, h)
    if long_side > MAX_LONG_SIDE:
        ratio = MAX_LONG_SIDE / long_side
        img = img.resize((int(w * ratio), int(h * ratio)), Image.LANCZOS)

    buf = io.BytesIO()
    if ext == "webp":
        img.save(buf, format="WEBP", quality=JPEG_QUALITY)
        return buf.getvalue(), "webp"

    # PNG / JPEG / その他ラスタは JPEG に統一
    if img.mode in ("RGBA", "LA", "P"):
        bg = Image.new("RGB", img.size, (255, 255, 255))
        rgba = img.convert("RGBA")
        bg.paste(rgba, mask=rgba.split()[-1])
        img = bg
    else:
        img = img.convert("RGB")
    img.save(buf, format="JPEG", quality=JPEG_QUALITY, optimize=True)
    return buf.getvalue(), "jpg"


def _detect_two_up_layout(
    doc, pptx_slide_count: int
) -> tuple[bool, str]:
    """sidecar PDF が 1 ページに 2 スライド縦積みの 2-up ハンドアウトか判定する．
    判定条件:
      1. pptx スライド数 == PDF ページ数 * 2 （strong evidence）
      2. PDF 1 ページ目が縦長（縦横比 height/width > 1.0）
    補助: 中央水平バンド（高さの 47-53%）の白色度が高い（独立性の簡易チェック）
    戻り値: (is_two_up, 判定理由)
    """
    n_pages = len(doc)
    if n_pages == 0:
        return False, "PDF が空"
    if pptx_slide_count == n_pages:
        return False, f"1:1 (pdf {n_pages} = pptx {pptx_slide_count})"
    if pptx_slide_count != n_pages * 2:
        return False, (
            f"スライド数不一致 (pptx {pptx_slide_count} vs pdf {n_pages})．"
            "1:1 でも 2-up でもないため 1 ページ 1 ファイルにフォールバック"
        )

    first = doc.load_page(0)
    if first.rect.height <= first.rect.width:
        return False, (
            f"PDF が横長 ({first.rect.width:.0f}x{first.rect.height:.0f})．"
            "縦積み 2-up と判定せず 1 ページ 1 ファイルにフォールバック"
        )

    # 中央バンドの白色度を補助判定
    try:
        import pymupdf  # type: ignore

        scale = 200.0 / first.rect.width
        pix = first.get_pixmap(matrix=pymupdf.Matrix(scale, scale), alpha=False)
        gray = Image.frombytes(
            "RGB", (pix.width, pix.height), pix.samples
        ).convert("L")
        w, h = gray.size
        band_top = int(h * 0.47)
        band_bot = int(h * 0.53)
        band_pixels = list(gray.crop((0, band_top, w, band_bot)).getdata())
        mean = sum(band_pixels) / len(band_pixels)
        if mean < 220:
            return True, (
                f"2-up 推定（縦横比＋スライド数一致）だが中央バンドの平均輝度が"
                f"{mean:.0f} と低く独立性が弱い．分割結果を要確認"
            )
        return True, (
            f"2-up 検出（縦横比 portrait＋pptx={pptx_slide_count}=2*pdf={n_pages}＋"
            f"中央バンド輝度 {mean:.0f}）"
        )
    except Exception as e:
        return True, (
            f"2-up 推定（縦横比＋スライド数一致．独立性チェックは {e} でスキップ）"
        )


def _save_jpeg(img: Image.Image, path: Path, max_edge: int, quality: int) -> None:
    long_side = max(img.size)
    if long_side > max_edge:
        ratio = max_edge / long_side
        img = img.resize(
            (int(img.size[0] * ratio), int(img.size[1] * ratio)), Image.LANCZOS
        )
    img.save(str(path), format="JPEG", quality=quality, optimize=True)


def render_slides_from_pdf(
    pdf_path: Path,
    slides_dir: Path,
    titles_by_index: dict[int, str],
    max_edge: int,
    quality: int,
    pptx_slide_count: int,
) -> tuple[int, list[str]]:
    """pdf_path の各ページを長辺 max_edge px の JPEG として slides_dir に書き出す．
    sidecar PDF が 2-up ハンドアウト（1 ページに 2 スライド縦積み）の場合は
    自動検出して上下分割し，slide_NN_top.jpg / slide_NN_bottom.jpg として
    書き出す（NN は PDF ページ番号，slides_map.md の Slide 列は pptx スライド
    番号を入れる）．
    戻り値: (成功画像数, slides_map.md 用の行リスト)
    """
    try:
        import pymupdf  # type: ignore
    except ImportError as e:
        print(
            f"WARN: pymupdf の import に失敗（{e}）．スライド合成画像のレンダリングをスキップ",
            file=sys.stderr,
        )
        return 0, []

    slides_dir.mkdir(parents=True, exist_ok=True)
    rows: list[str] = ["| Slide | File | Title |", "|---|---|---|"]
    ok_count = 0
    doc = pymupdf.open(str(pdf_path))
    try:
        is_two_up, reason = _detect_two_up_layout(doc, pptx_slide_count)
        print(f"PDF layout: {reason}", file=sys.stderr)

        for page_idx in range(len(doc)):
            page = doc.load_page(page_idx)
            page_w_pt = page.rect.width
            page_h_pt = page.rect.height
            try:
                if is_two_up:
                    # 各半分の長辺が max_edge となるようスケール決定
                    half_w_pt = page_w_pt
                    half_h_pt = page_h_pt / 2
                    scale = max_edge / max(half_w_pt, half_h_pt)
                    pix = page.get_pixmap(
                        matrix=pymupdf.Matrix(scale, scale), alpha=False
                    )
                    full = Image.frombytes(
                        "RGB", (pix.width, pix.height), pix.samples
                    )
                    w, h = full.size
                    mid = h // 2
                    top_img = full.crop((0, 0, w, mid))
                    bottom_img = full.crop((0, mid, w, h))
                    pdf_n = page_idx + 1
                    pptx_top = pdf_n * 2 - 1
                    pptx_bot = pdf_n * 2
                    top_name = f"slide_{pdf_n:02d}_top.jpg"
                    bot_name = f"slide_{pdf_n:02d}_bottom.jpg"
                    _save_jpeg(top_img, slides_dir / top_name, max_edge, quality)
                    _save_jpeg(
                        bottom_img, slides_dir / bot_name, max_edge, quality
                    )
                    ok_count += 2
                    for slide_n, fname in (
                        (pptx_top, top_name),
                        (pptx_bot, bot_name),
                    ):
                        title = titles_by_index.get(slide_n, "")
                        title_cell = title.replace("|", "｜").replace("\n", " ")
                        rows.append(f"| {slide_n:02d} | {fname} | {title_cell} |")
                else:
                    long_pt = max(page_w_pt, page_h_pt)
                    scale = max_edge / long_pt if long_pt > 0 else 1.0
                    pix = page.get_pixmap(
                        matrix=pymupdf.Matrix(scale, scale), alpha=False
                    )
                    img = Image.frombytes(
                        "RGB", (pix.width, pix.height), pix.samples
                    )
                    fname = f"slide_{page_idx + 1:02d}.jpg"
                    _save_jpeg(img, slides_dir / fname, max_edge, quality)
                    ok_count += 1
                    title = titles_by_index.get(page_idx + 1, "")
                    title_cell = title.replace("|", "｜").replace("\n", " ")
                    rows.append(f"| {page_idx + 1:02d} | {fname} | {title_cell} |")
            except Exception as e:
                print(
                    f"WARN: PDF page {page_idx + 1} のレンダリング失敗: {e}",
                    file=sys.stderr,
                )
    finally:
        doc.close()
    return ok_count, rows


def detect_repo_root(start: Path) -> Path | None:
    cur = start.resolve()
    while cur != cur.parent:
        if (cur / ".git").exists() and (cur / "slide").is_dir():
            return cur
        cur = cur.parent
    return None


def extract(pptx_path: Path, repo_root: Path) -> int:
    try:
        rel = pptx_path.resolve().relative_to(repo_root / "slide")
    except ValueError:
        print(
            f"ERROR: {pptx_path} が {repo_root}/slide/ 配下にありません",
            file=sys.stderr,
        )
        return 1

    if len(rel.parts) < 2:
        print(
            f"ERROR: {pptx_path} がイベントディレクトリ配下にありません "
            "(slide/{event-dir}/xxx.pptx の構造が必要)",
            file=sys.stderr,
        )
        return 1

    event_dir = rel.parts[0]
    pptx_stem = pptx_path.stem

    out_dir = repo_root / "slide" / ".extracted" / event_dir / pptx_stem
    images_dir = out_dir / "images"
    excluded_dir = out_dir / ".excluded"
    out_dir.mkdir(parents=True, exist_ok=True)
    images_dir.mkdir(parents=True, exist_ok=True)

    prs = Presentation(str(pptx_path))

    text_lines: list[str] = [f"# {pptx_path.name}", ""]
    image_map_rows: list[str] = [
        "| Slide | Image | 周辺テキスト抜粋 |",
        "|---|---|---|",
    ]
    exclusions: list[tuple[str, str, str]] = []
    image_counter = 0
    titles_by_index: dict[int, str] = {}

    for slide_idx, slide in enumerate(prs.slides, start=1):
        title = slide_title(slide) or "(no title)"
        titles_by_index[slide_idx] = title
        text_lines.append(f"## Slide {slide_idx:02d}: {title}")
        text_lines.append("")

        body_chunks: list[str] = []
        for tf in iter_non_title_text_frames(slide):
            t = tf.text.strip()
            if t:
                body_chunks.append(t)
        text_lines.append("### Body")
        text_lines.append("")
        if body_chunks:
            for chunk in body_chunks:
                for line in chunk.splitlines():
                    text_lines.append(line.rstrip())
                text_lines.append("")
        else:
            text_lines.append("_(本文なし)_")
            text_lines.append("")

        notes_text = ""
        if slide.has_notes_slide:
            ntf = slide.notes_slide.notes_text_frame
            if ntf is not None:
                notes_text = ntf.text.strip()
        text_lines.append("### Notes")
        text_lines.append("")
        if notes_text:
            for line in notes_text.splitlines():
                text_lines.append(line.rstrip())
            text_lines.append("")
        else:
            text_lines.append("_(ノートなし)_")
            text_lines.append("")

        body_digest = " / ".join(body_chunks)[:120] if body_chunks else ""

        for pic in iter_pictures(slide.shapes):
            image_counter += 1
            try:
                blob = pic.image.blob
                ext = pic.image.ext or "bin"
            except Exception as e:
                fname = f"{pptx_stem}_{image_counter:02d}.unknown"
                exclusions.append((fname, "blob取得失敗", str(e)))
                continue

            ext_lower = ext.lower().lstrip(".")

            if ext_lower in UNSUPPORTED_VECTOR_EXTS:
                fname = f"{pptx_stem}_{image_counter:02d}.{ext_lower}"
                excluded_dir.mkdir(parents=True, exist_ok=True)
                (excluded_dir / fname).write_bytes(blob)
                exclusions.append(
                    (fname, f"Pillow で扱えない形式({ext_lower})", "手動対応要")
                )
                continue

            try:
                new_blob, final_ext = normalize_image(blob, ext_lower)
            except Exception as e:
                fname = f"{pptx_stem}_{image_counter:02d}.{ext_lower}"
                excluded_dir.mkdir(parents=True, exist_ok=True)
                (excluded_dir / fname).write_bytes(blob)
                exclusions.append((fname, "Pillow 正規化失敗", str(e)))
                continue

            fname = f"{pptx_stem}_{image_counter:02d}.{final_ext}"
            # 過去の手動除外を尊重: .excluded/{fname} が既にあれば images/ に
            # 復活させず exclusion_log に「過去除外を継承」として記録する
            if (excluded_dir / fname).exists():
                exclusions.append(
                    (fname, "過去の手動除外を継承（.excluded/ に既存）", "保持")
                )
                # images/ にゴーストファイルが残っていたら掃除
                stale = images_dir / fname
                if stale.exists():
                    stale.unlink()
                continue
            (images_dir / fname).write_bytes(new_blob)
            excerpt = body_digest.replace("|", "｜").replace("\n", " ")
            image_map_rows.append(f"| {slide_idx:02d} | {fname} | {excerpt} |")

    (out_dir / "text.md").write_text("\n".join(text_lines) + "\n", encoding="utf-8")
    (out_dir / "image_map.md").write_text(
        "\n".join(image_map_rows) + "\n", encoding="utf-8"
    )

    log_lines = ["| ファイル名 | 除外理由 | 備考 |", "|---|---|---|"]
    for fname, reason, note in exclusions:
        r = reason.replace("|", "｜")
        n = note.replace("|", "｜").replace("\n", " ")
        log_lines.append(f"| {fname} | {r} | {n} |")
    (out_dir / "exclusion_log.md").write_text(
        "\n".join(log_lines) + "\n", encoding="utf-8"
    )

    extracted_count = image_counter - len(exclusions)
    print(
        f"Extracted {extracted_count} images "
        f"(excluded {len(exclusions)}, total picture shapes {image_counter})"
    )

    pdf_path = pptx_path.with_suffix(".pdf")
    if pdf_path.exists():
        slides_ok, slides_rows = render_slides_from_pdf(
            pdf_path,
            out_dir / "slides",
            titles_by_index,
            MAX_LONG_SIDE,
            JPEG_QUALITY,
            len(prs.slides),
        )
        if slides_rows:
            (out_dir / "slides_map.md").write_text(
                "\n".join(slides_rows) + "\n", encoding="utf-8"
            )
        print(f"Rendered {slides_ok} slide composites from {pdf_path.name}")
    else:
        print(
            f"INFO: sidecar PDF ({pdf_path.name}) が見つからず，スライド合成画像は生成しません．"
            " pptx を PDF に書き出して並置するとレンダリングされます．",
            file=sys.stderr,
        )

    print(f"Output: {out_dir.relative_to(repo_root)}")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(
        description="pptx から本文・スピーカーノート・画像を staging に抽出"
    )
    parser.add_argument("pptx_path", type=Path, help="抽出対象の pptx ファイル")
    parser.add_argument(
        "--repo-root",
        type=Path,
        default=None,
        help="リポジトリのルート．未指定時は pptx のパスから自動検出",
    )
    args = parser.parse_args()

    pptx_path: Path = args.pptx_path
    if not pptx_path.exists() or pptx_path.suffix.lower() != ".pptx":
        print(f"ERROR: {pptx_path} は pptx ファイルではありません", file=sys.stderr)
        return 1

    repo_root = args.repo_root
    if repo_root is None:
        repo_root = detect_repo_root(pptx_path)
    if repo_root is None:
        print(
            "ERROR: repo root を検出できません．--repo-root で明示してください",
            file=sys.stderr,
        )
        return 1

    return extract(pptx_path, repo_root.resolve())


if __name__ == "__main__":
    sys.exit(main())
