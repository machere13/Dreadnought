import { Splitter } from '@dreadnought/ui/react';

export function SplitterDemo() {
  return (
    <Splitter
      style={{ height: 200 }}
      slotProps={{
        primary: { style: { padding: 8 } },
        secondary: { style: { padding: 8 } },
      }}
      defaultSize={104}
      minSize={72}
      minSecondarySize={88}
      maxSize={360}
      primary={
        <>
          <strong>Папки</strong>
          <p>Планы</p>
          <p>Архив</p>
        </>
      }
      secondary={
        <>
          <strong>Планы</strong>
          <p>План на май</p>
          <p>План на июнь</p>
        </>
      }
    />
  );
}
