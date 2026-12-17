import { createArcRenderer } from './arcRenderer';

const renderers = new WeakMap<HTMLCanvasElement, ReturnType<typeof createArcRenderer>>();

export function drawScreenArc(canvas: HTMLCanvasElement, position: number) {
  const rail = canvas.parentElement;
  if (!rail) return;
  const images = rail.querySelectorAll('img');
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const slide = images[0].clientWidth;
  const base = images[0].clientHeight;
  if (!width || !height || !slide || !base) return;

  const ratio = Math.min(window.devicePixelRatio, 2);
  const columns = Math.round(width * ratio);
  const rows = Math.round(height * ratio);
  if (canvas.width !== columns) canvas.width = columns;
  if (canvas.height !== rows) canvas.height = rows;
  if (!renderers.has(canvas)) {
    renderers.set(canvas, createArcRenderer(canvas));
    canvas.addEventListener('webglcontextlost', (event) => {
      event.preventDefault();
      canvas.removeAttribute('width');
    });
    canvas.addEventListener('webglcontextrestored', () => {
      renderers.set(canvas, createArcRenderer(canvas));
      const selected = Array.from(images).findIndex((image) => image.closest('[aria-current]'));
      drawScreenArc(canvas, Math.max(0, selected));
    });
  }
  const render = renderers.get(canvas);
  if (render) {
    render(images, position, slide * ratio, base * ratio, ratio);
    return;
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, columns, rows);

  const gap = Math.max(12, slide * 0.035);
  const pitch = slide + gap;
  const center = columns / 2;
  const radius = center * 1.06;
  const scale =
    (0.84 * (rows - base * ratio - 4)) / (radius - Math.sqrt(radius ** 2 - center ** 2));
  const top = (x: number) => {
    const depth = radius - Math.sqrt(radius ** 2 - (x - center) ** 2);
    return (rows - base * ratio - depth * scale) / 2;
  };

  ctx.strokeStyle = '#ffffff38';
  ctx.lineWidth = ratio;
  const step = pitch * ratio;
  const half = (slide * ratio) / 2;
  const first = Math.ceil(position - (center + half) / step);
  for (let index = first; index < position + (center + half) / step; index++) {
    const mid = center + (index - position) * step;
    const left = mid - half;
    const right = mid + half;
    const img = images[((index % images.length) + images.length) % images.length];
    if (!img.complete || !img.naturalWidth) continue;
    const start = Math.max(0, left);
    const end = Math.min(columns, right);
    const sample = img.naturalWidth / (2 * half);
    ctx.globalAlpha = 1 - 0.38 * Math.min(1, Math.abs(index - position));
    // Combine neighbouring columns only in motion, with subpixel curvature error.
    const limit = Math.round(end);
    const moving = !Number.isInteger(position);
    for (let x = Math.round(start); x < limit;) {
      let span = 1;
      if (moving) {
        const firstY = top(x + 0.5);
        while (span < 4 && x + span < limit && Math.abs(top(x + span + 0.5) - firstY) < 0.4) span++;
      }
      const y = top(x + span / 2);
      const source = Math.max(0, Math.min(img.naturalWidth - sample * span, (x - left) * sample));
      ctx.drawImage(img, source, 0, sample * span, img.naturalHeight, x, y, span, rows - y * 2);
      x += span;
    }
    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.moveTo(start, top(start));
    for (let x = start; x < end; x += 4) ctx.lineTo(x, top(x));
    ctx.lineTo(end, top(end));
    if (right > columns) ctx.moveTo(end, rows - top(end));
    for (let x = end; x > start; x -= 4) ctx.lineTo(x, rows - top(x));
    ctx.lineTo(start, rows - top(start));
    if (left >= 0) ctx.lineTo(start, top(start));
    ctx.stroke();
  }
}
