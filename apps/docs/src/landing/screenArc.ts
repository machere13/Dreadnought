const projections = new WeakMap<HTMLCanvasElement, HTMLCanvasElement>();

function drawLens(output: CanvasRenderingContext2D, arc: HTMLCanvasElement, side: number) {
  const { width, height } = arc;
  output.clearRect(0, 0, width, height);
  const middle = width - 2 * side;
  output.drawImage(arc, side, 0, middle, height, side, 0, middle, height);
  for (let y = 0; y < height; y++) {
    const distance = (2 * y + 1) / height - 1;
    const zoom = 1 + 0.26 * (1 - distance ** 2) ** 2;
    const span = side / zoom;
    output.drawImage(arc, side - span, y, span, 1, 0, y, side, 1);
    output.drawImage(arc, width - side, y, span, 1, width - side, y, side, 1);
  }
}

export function drawScreenArc(canvas: HTMLCanvasElement, position: number) {
  const rail = canvas.parentElement;
  const output = canvas.getContext('2d');
  if (!rail || !output) return;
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
  let arc = projections.get(canvas);
  if (!arc) {
    arc = document.createElement('canvas');
    projections.set(canvas, arc);
  }
  if (arc.width !== columns) arc.width = columns;
  if (arc.height !== rows) arc.height = rows;
  const ctx = arc.getContext('2d');
  if (!ctx) return;
  ctx.clearRect(0, 0, columns, rows);

  const gap = Math.max(12, slide * 0.035);
  const pitch = slide + gap;
  const center = columns / 2;
  const radius = center * 1.06;
  const scale = (0.84 * (rows - base * ratio - 4)) / (radius - Math.sqrt(radius ** 2 - center ** 2));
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
    for (let x = Math.round(start); x < Math.round(end); x++) {
      const y = top(x + 0.5);
      const source = Math.max(0, Math.min(img.naturalWidth - sample, (x - left) * sample));
      ctx.drawImage(img, source, 0, sample, img.naturalHeight, x, y, 1, rows - y * 2);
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
  drawLens(output, arc, Math.floor(center - half));
}
