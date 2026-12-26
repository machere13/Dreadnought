import { iconPresentation, iconGeometry } from '../../DataDisplay/Icon/index.ts';
import selection from '../../Selection.module.css';
import styles from './Select.module.css';
export const selectPresentation = {
  root: `dreadnought-text-select ${styles.root}`,
  sizes: { default: undefined, compact: styles.compact },
  variants: { outlined: undefined, filled: styles.filled, borderless: styles.borderless },
  popup: `dreadnought-text-select ${styles.popup}`,
  option: styles.option,
  groupLabel: styles.groupLabel,
  clear: styles.clear,
  mark: selection.mark,
  icon: iconPresentation.root,
  icons: { close: iconGeometry('close'), down: iconGeometry('down'), check: iconGeometry('check') },
};
