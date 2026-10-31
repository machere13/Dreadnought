import { useSplitter } from './useSplitter.ts';
import type { SplitterAdapterProps } from './splitter.types.ts';

export function SplitterAdapter({
  primary,
  secondary,
  slotProps = {},
  size,
  defaultSize,
  minSize,
  maxSize,
  minSecondarySize,
  step,
  orientation,
  dir,
  disabled,
  onSizeChange,
  onResizeEnd,
  ...props
}: SplitterAdapterProps) {
  const splitter = useSplitter({
    size,
    defaultSize,
    minSize,
    maxSize,
    minSecondarySize,
    step,
    orientation,
    dir,
    disabled,
    onSizeChange,
    onResizeEnd,
  });
  return (
    <div {...splitter.getRootProps(props)}>
      <div {...splitter.getPrimaryProps(slotProps.primary)}>{primary}</div>
      <div {...splitter.getSeparatorProps(slotProps.separator)} />
      <div {...splitter.getSecondaryProps(slotProps.secondary)}>{secondary}</div>
    </div>
  );
}
