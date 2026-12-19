import { Icon } from '../../DataDisplay/Icon/Icon.tsx';
import { CommandPaletteAdapter } from '@dreadnought/react/unstyled';
import type { CommandPaletteAdapterProps } from '@dreadnought/react/unstyled';
import { modalPresentation } from '#presentation/Overlays/Modal/modalPresentation.ts';
import styles from '#presentation/Overlays/CommandPalette/CommandPalette.module.css';

export interface CommandPaletteProps extends CommandPaletteAdapterProps {}

export function CommandPalette({ className, ...props }: CommandPaletteProps) {
  return (
    <CommandPaletteAdapter
      closeIcon={
        <span className={styles.closeHint} aria-hidden="true">
          <kbd>Esc</kbd>
          <Icon name="close" />
        </span>
      }
      {...props}
      className={[modalPresentation.root, styles.root, className].filter(Boolean).join(' ')}
    />
  );
}
