import { PopconfirmAdapter } from '@dreadnought/react/unstyled';
import type { PopconfirmAdapterProps } from '@dreadnought/react/unstyled';
import { popoverPresentation } from '#presentation/Overlays/Popover/popoverPresentation.ts';
import styles from '#presentation/Overlays/Popconfirm/Popconfirm.module.css';
import { Button } from '../../Controls/Button/index.ts';

export type PopconfirmProps = Omit<PopconfirmAdapterProps, 'renderAction'>;

export function Popconfirm({ className, ...props }: PopconfirmProps) {
  return (
    <PopconfirmAdapter
      {...props}
      className={[popoverPresentation.root, styles.panel, className].filter(Boolean).join(' ')}
      renderAction={(kind, action) => (
        <Button
          {...action}
          loading={action['aria-disabled'] === true}
          size="compact"
          variant={kind === 'cancel' ? 'secondary' : 'primary'}
        />
      )}
    />
  );
}
