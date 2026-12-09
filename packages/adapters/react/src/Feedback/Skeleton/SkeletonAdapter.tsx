import type { ComponentPropsWithRef } from 'react';
import { getSkeletonState, type SkeletonStateOptions } from '@dreadnought/core';

export type SkeletonAdapterProps = SkeletonStateOptions &
  Omit<ComponentPropsWithRef<'div'>, 'children' | 'dangerouslySetInnerHTML'> & {
    label?: string;
    width?: number | string;
    height?: number | string;
  };

export function SkeletonAdapter({
  label,
  variant,
  count,
  width,
  height,
  ...rootProps
}: SkeletonAdapterProps) {
  const state = getSkeletonState({ variant, count });
  const shapeStyle = { inlineSize: width, blockSize: height };

  return (
    <div {...rootProps} data-ui="skeleton" data-variant={state.variant}>
      {label && (
        <div data-slot="label" role="status">
          {label}
        </div>
      )}
      {Array.from({ length: state.count }, (_, index) => (
        <div key={index} {...state.shapeProps} data-slot="shape" style={shapeStyle} />
      ))}
    </div>
  );
}
