export const instructions =
  'Generate code only for the supplied fixture. No tools, network or filesystem access. Follow the requested output format.';

export function numbered(source) {
  return source
    .split(/\r?\n/)
    .map((line, i) => i + 1 + '|' + line)
    .join('\n');
}

export function applyEdits(source, patch) {
  const lines = source.split(/\r?\n/);
  const out = [];
  let cursor = 0;
  const blocks = patch.trim().split(/^@@ (\d+)-(\d+) @@\r?\n/m);
  if (blocks.shift() !== '' || !blocks.length) throw Error('Expected line edits');
  while (blocks.length) {
    const [a, b, body] = blocks.splice(0, 3);
    const start = Number(a),
      end = Number(b);
    if (start <= cursor || end < start || end > lines.length || /^@@/m.test(body))
      throw Error('Invalid or overlapping line edits');
    out.push(...lines.slice(cursor, start - 1), body.trimEnd());
    cursor = end;
  }
  return [...out, ...lines.slice(cursor)].join('\n');
}

function score(side) {
  return side.screens.reduce(
    (total, screen) => total + screen.design.reduce((a, b) => a + b, 0),
    0,
  );
}

export function target(dn, other, eligible) {
  if (!eligible) return null;
  const designDelta = score(dn) - score(other);
  const tokens = dn.tokens * 5 <= other.tokens * 4;
  const faster = dn.seconds < other.seconds;
  return { designDelta, tokens, faster, met: designDelta >= 0 && tokens && faster };
}
