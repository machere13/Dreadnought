import { getListState } from '@dreadnought/core';
export function markParts(text, query = '') {
  if (!query) return [text];
  return text.split(new RegExp('(' + query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'giu'));
}
export function badgeText(label, count, max, showZero) {
  if (count === undefined) return label;
  if (count === 0 && !showZero) return '';
  return count > max ? max + '+' : String(count);
}
export function copyCode(code, notify) {
  let timer,
    active = true;

  const finish = (ok, error) => {
    if (!active) return;
    timer = setTimeout(() => notify(null), 2000);
    notify(ok, error);
  };
  Promise.resolve()
    .then(() => navigator.clipboard.writeText(code))
    .then(
      () => finish(true),
      (error) => finish(false, error),
    );
  return () => {
    active = false;
    clearTimeout(timer);
  };
}
export function displayList(items, loading, getKey, getGroup) {
  const state = getListState({
    items,
    loading,
    getKey: getKey ?? ((item) => item.id),
    getGroup: getGroup ?? ((item) => item.group),
  });
  return { ...state, groups: Array.from(state.groups) };
}
export function deltaTone(dir) {
  return dir === 'up' ? 'positive' : dir === 'down' ? 'negative' : 'neutral';
}
