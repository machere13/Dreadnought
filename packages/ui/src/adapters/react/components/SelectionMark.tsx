import { Icon } from './DataDisplay/Icon/Icon.tsx';
import styles from '#presentation/Selection.module.css';

export function renderSelectionMark(selected: boolean) {
  return (
    <span data-slot="option-check" aria-hidden="true" className={styles.mark}>
      {selected && <Icon name="check" />}
    </span>
  );
}
