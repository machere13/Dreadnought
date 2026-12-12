import { AvatarAdapter, type AvatarAdapterProps } from '@dreadnought/react/unstyled';
import styles from '#presentation/DataDisplay/Avatar/Avatar.module.css';

export type AvatarProps = AvatarAdapterProps & {
  size?: 'compact' | 'default' | 'large';
  shape?: 'circle' | 'square';
};

export function Avatar({ size = 'default', shape = 'circle', className, ...props }: AvatarProps) {
  return (
    <AvatarAdapter
      {...props}
      data-size={size}
      data-shape={shape}
      className={[styles.root, className].filter(Boolean).join(' ')}
    />
  );
}
