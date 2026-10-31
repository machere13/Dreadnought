import { useState } from 'react';
import { Splitter } from '@dreadnought/ui/react';

export function SplitterVerticalDemo() {
  const [size, setSize] = useState(140);
  return (
    <>
      <p>Высота редактора: {Math.round(size)} px</p>
      <Splitter
        orientation="vertical"
        style={{ height: 360 }}
        size={size}
        onSizeChange={setSize}
        minSize={100}
        minSecondarySize={100}
        primary={
          <>
            <h3>Редактор</h3>
            <p>Исходный документ.</p>
          </>
        }
        secondary={
          <>
            <h3>Предпросмотр</h3>
            <p>Результат под редактором.</p>
          </>
        }
      />
    </>
  );
}
