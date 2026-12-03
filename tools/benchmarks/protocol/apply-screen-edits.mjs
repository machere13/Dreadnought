export function applyEdits(source, edits) {
  if (!Array.isArray(edits)) throw Error('Expected an array of replacements');
  for (const edit of edits) {
    if (!Array.isArray(edit) || edit.length !== 2 ||
        typeof edit[0] !== 'string' || !edit[0].length || typeof edit[1] !== 'string') {
      throw Error('Expected [non-empty source text, replacement text]');
    }
    const [before, after] = edit;
    const start = source.indexOf(before);
    if (start < 0 || source.indexOf(before, start + 1) >= 0) {
      throw Error('Replacement source must occur exactly once: ' + JSON.stringify(before.slice(0, 100)));
    }
    source = source.slice(0, start) + after + source.slice(start + before.length);
  }
  return source;
}
