import type { HTMLAttributes, Ref, RefCallback, ReactNode, ComponentPropsWithRef } from 'react';

export interface UseSplitterOptions {
  size?: number;
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  minSecondarySize?: number;
  step?: number;
  orientation?: 'horizontal' | 'vertical';
  dir?: 'ltr' | 'rtl';
  disabled?: boolean;
  onSizeChange?: (size: number) => void;
  onResizeEnd?: (size: number, reason: 'commit' | 'cancel') => void;
}

export type SplitterElementProps = HTMLAttributes<HTMLElement> & { ref?: Ref<HTMLElement> };
export type SplitterPartProps = Omit<SplitterElementProps, 'ref'> & {
  ref: RefCallback<HTMLElement>;
};
export interface UseSplitterResult {
  size: number;
  min: number;
  max: number;
  resizing: boolean;
  cancel: () => void;
  getRootProps: (props?: SplitterElementProps) => SplitterPartProps;
  getPrimaryProps: (props?: SplitterElementProps) => SplitterPartProps;
  getSecondaryProps: (props?: SplitterElementProps) => SplitterPartProps;
  getSeparatorProps: (props?: SplitterElementProps) => SplitterPartProps;
}

export type SplitterAdapterProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'dir'> &
  UseSplitterOptions & {
    primary: ReactNode;
    secondary: ReactNode;
    slotProps?: {
      primary?: SplitterElementProps;
      secondary?: SplitterElementProps;
      separator?: SplitterElementProps;
    };
  };
