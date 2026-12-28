export function bindToastQueue(publish, { maxCount } = {}) {
  if (maxCount !== undefined && (!Number.isSafeInteger(maxCount) || maxCount < 1))
    throw new RangeError('Toast maxCount must be a positive safe integer.');
  let entries = [];
  let next = 0;
  function replace(items) {
    entries = items;
    publish(items);
  }
  function remove(id) {
    replace(entries.filter((item) => item.id !== id));
  }
  function add(props) {
    const id = 'toast-' + next++;
    const openChange = (open) => {
      if (!open) remove(id);
    };
    const item = { id, props: { ...props, open: true }, openChange };
    replace([...entries, item].slice(-(maxCount ?? Infinity)));
    return id;
  }
  function update(id, patch) {
    replace(
      entries.map((item) =>
        item.id === id ? { ...item, props: { ...item.props, ...patch, open: true } } : item,
      ),
    );
  }
  return { add, update, remove, clear: () => replace([]) };
}
