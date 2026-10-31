import { useSplitter, SplitterAdapter } from '@dreadnought/react';
import { useSplitter as useLogicSplitter } from '@dreadnought/react/logic';
import { SplitterAdapter as UnstyledSplitter } from '@dreadnought/react/unstyled';
import { getResizeState } from '@dreadnought/core';
import type { ResizeStateOptions } from '@dreadnought/core';
const options: ResizeStateOptions = { available: 600 };
getResizeState(200, options);
export function PublicSplitter() {
  const splitter = useSplitter();
  useLogicSplitter({
    onResizeEnd: (size, reason) => {
      void size;
      void reason;
    },
  });
  return (
    <>
      <div {...splitter.getRootProps()}>
        <div {...splitter.getPrimaryProps()} />
        <div {...splitter.getSeparatorProps()} />
        <div {...splitter.getSecondaryProps()} />
      </div>
      <SplitterAdapter primary="A" secondary="B" />
      <UnstyledSplitter primary="A" secondary="B" />
    </>
  );
}
