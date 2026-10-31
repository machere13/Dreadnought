import { Splitter } from '@dreadnought/ui/react';

export function SplitterDemo() {
  return (
    <Splitter
      style={{ height: 240 }}
      defaultSize={200}
      minSize={120}
      minSecondarySize={140}
      maxSize={360}
      primary={
        <>
          <h3>Папки</h3>
          <p>Проекты, документы и архив.</p>
        </>
      }
      secondary={
        <>
          <h3>Документ</h3>
          <p>Потяните границу или выделите её клавишей Tab и используйте стрелки.</p>
        </>
      }
    />
  );
}
