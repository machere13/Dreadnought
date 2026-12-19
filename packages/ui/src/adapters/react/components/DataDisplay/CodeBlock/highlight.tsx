const keywords = new Set(
  'as async await break case catch class const continue def else export false False finally for from function if import in interface let new None null return throw true True try type undefined var while yield'.split(' '),
);

export function highlight(code: string, language?: string) {
  if (!language || !/^(?:[jt]sx?|javascript|typescript|json|py|python)$/i.test(language)) return code;

  const python = /^py/i.test(language);
  const tokens = python
    ? /(#.*|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|\b\w+\b)/g
    : /(\/\/.*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`|\b\w+\b)/g;
  return code.split(tokens).map((text, index) => {
    if (index % 2 === 0) return text;
    const token = keywords.has(text) ? 'keyword'
      : /^[#\/]/.test(text) ? 'comment'
      : /^["'`0-9]/.test(text) ? 'literal' : null;
    return token ? <span key={index} data-token={token}>{text}</span> : text;
  });
}
