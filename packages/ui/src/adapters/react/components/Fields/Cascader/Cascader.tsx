import { renderSelectionMark } from '../../SelectionMark.tsx';
import { CascaderAdapter, type CascaderAdapterProps } from '@dreadnought/react/unstyled';
import { selectPresentation } from '#presentation/Fields/Select/selectPresentation.ts';
import { popoverPresentation } from '#presentation/Overlays/Popover/popoverPresentation.ts';
import styles from '#presentation/Fields/Cascader/Cascader.module.css';
import { Icon } from '../../DataDisplay/Icon/Icon.tsx';

export type CascaderProps = CascaderAdapterProps;
export function Cascader({
  className,
  popupClassName,
  indicator,
  nextIndicator,
  clearContent,
  ...props
}: CascaderProps) {
  return (
    <CascaderAdapter
      renderSelectionMark={renderSelectionMark}
      {...props}
      className={[selectPresentation.root, selectPresentation.variants.filled, styles.root, className].filter(Boolean).join(' ')}
      popupClassName={[popoverPresentation.root, styles.popup, popupClassName]
        .filter(Boolean)
        .join(' ')}
      indicator={indicator ?? <Icon name="down" />}
      nextIndicator={nextIndicator ?? <Icon name="right" />}
      clearContent={clearContent ?? <Icon name="close" />}
    />
  );
}
