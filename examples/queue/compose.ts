export const note = '## Порядок встречи\n\n- Утвердить **макеты**\n- Согласовать сроки';
export async function simulateUpload(
  file: File,
  signal: AbortSignal,
  progress: (value: number) => void,
) {
  for (let value = 10; value <= 100; value += 10) {
    await new Promise((resolve) => setTimeout(resolve, 150));
    signal.throwIfAborted();
    progress(value);
  }
  return void file;
}
