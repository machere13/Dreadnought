import { tokenizeCode } from '#presentation/DataDisplay/CodeBlock/tokenizeCode.ts';
export function highlight(code: string, language?: string) {
  return tokenizeCode(code, language).map(({ text, token }, index) =>
    token ? (
      <span key={index} data-token={token}>
        {text}
      </span>
    ) : (
      text
    ),
  );
}
