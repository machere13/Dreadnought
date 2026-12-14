export function briefApi(brief, contracts) {
  const { props, note, hints = {} } = brief ?? {};
  if (
    !Array.isArray(props) ||
    !props.length ||
    new Set(props).size !== props.length ||
    typeof note !== 'string' ||
    !note.trim()
  )
    throw Error('Invalid brief metadata');
  if (
    !hints ||
    Array.isArray(hints) ||
    typeof hints !== 'object' ||
    Object.entries(hints).some(
      ([name, text]) => !props.includes(name) || typeof text !== 'string' || !text.trim(),
    )
  )
    throw Error('Invalid brief hints');
  for (const { variants } of contracts) {
    for (const { properties } of variants) {
      const byName = new Map(properties.map((p) => [p.name, p]));
      if (
        properties.some((p) => !p.optional && !props.includes(p.name)) ||
        props.some((name) => !byName.has(name))
      )
        continue;
      const api = {};
      for (const name of props) {
        const { optional, type } = byName.get(name);
        const signature = optional ? type.replace(/ \| undefined$/, '') : type;
        api[name + (optional ? '?' : '')] = Object.hasOwn(hints, name) ? hints[name] : signature;
      }
      return { api, note };
    }
  }
  throw Error('Brief must cover required props of one compatible variant');
}
