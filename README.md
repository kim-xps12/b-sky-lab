# B-SKY Lab

孔明／木村優太郎のポートフォリオ兼技術ブログ．Astro + Tailwind CSS で構築し，GitHub Actions で GitHub Pages に配信している静的サイト．

- 公開 URL: <https://kim-xps12.github.io/b-sky-lab/>
- ライセンス: [MIT](LICENSE)

## 必要要件

- Node.js 20 以上

## ローカル開発

```bash
npm install
npm run dev
```

`astro.config.mjs` で `base: '/b-sky-lab'` を設定しているため，開発サーバは **<http://localhost:4321/b-sky-lab/>** を開く必要がある．

## 本番ビルド・プレビュー

```bash
npm run build      # dist/ に静的ファイルを生成
npm run preview    # dist/ をローカル配信して確認
```

## テスト

```bash
npm test           # 型検査 → ビルド → 既存ブログ URL 不変性検証 → リンク切れ検出
```

個別に実行する場合は `npm run check` / `npm run test:urls` / `npm run test:links`．

## デプロイ

`main` ブランチへ push すると `.github/workflows/deploy.yml` が走り，`dist/` を artifact として GitHub Pages に配信する．手動操作は不要．

## 詳細なドキュメント

- [CLAUDE.md](CLAUDE.md) — リポジトリの構造・制約・運用ルール
- [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md) — 要件定義
- [docs/DESIGN_SPEC.md](docs/DESIGN_SPEC.md) — デザイン仕様書
- [docs/HANDOFF.md](docs/HANDOFF.md) — 実装段取り
