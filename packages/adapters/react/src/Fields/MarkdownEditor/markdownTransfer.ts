import type { DragEvent } from 'react';
export function markdownTransfer(
  acceptsImage: () => boolean,
  insertImage: (file: File) => unknown,
) {
  function receiveImage(
    event: { defaultPrevented: boolean; preventDefault(): void },
    transfer: DataTransfer | null,
  ) {
    if (event.defaultPrevented || !acceptsImage() || !transfer) {
      return;
    }
    const files = Array.from(transfer.files);
    if (files.length !== 1 || !files[0].type.startsWith('image/')) {
      return;
    }
    event.preventDefault();
    void insertImage(files[0]);
  }

  function dragOver(event: DragEvent<HTMLTextAreaElement>) {
    if (event.defaultPrevented || !acceptsImage() || !event.dataTransfer) {
      return;
    }
    const files = Array.from(event.dataTransfer.items).filter((item) => item.kind === 'file');
    if (files.length !== 1 || !files[0].type.startsWith('image/')) {
      return;
    }
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  }
  return { receiveImage, dragOver };
}
