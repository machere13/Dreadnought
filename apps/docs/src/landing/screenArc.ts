export function drawScreenArc(canvas: HTMLCanvasElement, position: number) {
  const rail = canvas.parentElement;
  const ctx = canvas.getContext('2d');
  if (!rail || !ctx) return;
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
  ctx.clearRect(0, 0, columns, rows);

  const gap = Math.max(12, slide * 0.035);
  const pitch = slide + gap;
  const center = columns / 2;
  const radius = center * 1.06;
  const scale = (rows - base * ratio - 4) / (radius - Math.sqrt(radius ** 2 - center ** 2));
  const top = (x: number) => {
    const depth = radius - Math.sqrt(radius ** 2 - (x - center) ** 2);
    return (rows - base * ratio - depth * scale) / 2;
  };

  // Sample the continuous arc in viewport coordinates, independent of slide boundaries.
  for (let x = 0; x < columns; x++) {
    const offset = (x + 0.5 - center) / (pitch * ratio);
    const nearest = Math.round(position + offset);
    const u = (position + offset - nearest) * (pitch / slide) + 0.5;
    if (u < 0 || u >= 1) continue;
    const img = images[((nearest % images.length) + images.length) % images.length];
    if (!img.complete || !img.naturalWidth) continue;
    const y = top(x + 0.5);
    const sample = img.naturalWidth / (slide * ratio);
    ctx.globalAlpha = 1 - 0.55 * ((x - center) / center) ** 2;
    ctx.drawImage(
      img,
      Math.max(0, u * img.naturalWidth - sample / 2),
      0,
      sample,
      img.naturalHeight,
      x,
      y,
      1,
      rows - y * 2,
    );
  }
  ctx.globalAlpha = 1;
  ctx.strokeStyle = '#ffffff38';
  ctx.lineWidth = ratio;
  const step = pitch * ratio;
  const half = (slide * ratio) / 2;
  const first = Math.ceil(position - (center + half) / step);
  for (let mid = center + (first - position) * step; mid < columns + half; mid += step) {
    const left = mid - half;
    const right = mid + half;
    if (right < 0 || left > columns) continue;
    const start = Math.max(0, left);
    const end = Math.min(columns, right);
    ctx.beginPath();
    ctx.moveTo(start, top(start));
    for (let x = start; x < end; x += 4) ctx.lineTo(x, top(x));
    ctx.lineTo(end, top(end));
    if (right > columns) ctx.moveTo(end, rows - top(end));
    for (let x = end; x > start; x -= 4) ctx.lineTo(x, rows - top(x));
    ctx.lineTo(start, rows - top(start));
    if (left >= 0) ctx.closePath();
    ctx.stroke();
  }
}
