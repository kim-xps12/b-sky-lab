export {};
const model = document.querySelector<HTMLImageElement>('#turntable');
if (model) {
  const folder = new URL('.', model.src);
  let frame = 0;
  let drag: {id:number; x:number; start:number} | undefined;
  function show(index:number) {
    if (!model) return;
    const next = (index % 36 + 36) % 36;
    if (next === frame) return;
    frame = next;
    model.src = new URL(frame + '.webp', folder).href;
    model.setAttribute('aria-valuenow', String(frame * 10));
    model.setAttribute('aria-valuetext', frame * 10 + '度');
  }
  model.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    model.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId, x:event.clientX, start:frame};
  });
  model.addEventListener('pointermove', event => {
    if (!drag || event.pointerId !== drag.id) return;
    show(drag.start - Math.round((event.clientX - drag.x) * 36 / model.width));
  });
  model.addEventListener('lostpointercapture', () => {drag = undefined});
  model.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowLeft': case 'ArrowDown': show(frame - 1); break;
      case 'ArrowRight': case 'ArrowUp': show(frame + 1); break;
      case 'Home': show(0); break;
      case 'End': show(35); break;
      default: return;
    }
    event.preventDefault();
  });
  model.parentElement?.querySelector('button')?.addEventListener('click', () => show(frame + 3));
}
