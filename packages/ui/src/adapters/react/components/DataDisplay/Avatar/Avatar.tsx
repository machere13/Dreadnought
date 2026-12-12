import {
  AvatarAdapter,
  AvatarGroupAdapter,
  type AvatarAdapterProps,
  type AvatarGroupAdapterProps,
} from '@dreadnought/react/unstyled';
import { popoverPresentation } from '#presentation/Overlays/Popover/popoverPresentation.ts';
import { Button } from '../../Controls/Button/index.ts';
import styles from '#presentation/DataDisplay/Avatar/Avatar.module.css';

export type AvatarProps = AvatarAdapterProps & {
  size?: 'compact' | 'default' | 'large';
  shape?: 'circle' | 'square';
};

function AvatarComponent({ size = 'default', shape = 'circle', className, ...props }: AvatarProps) {
  return (
    <AvatarAdapter
      {...props}
      data-size={size}
      data-shape={shape}
      className={[styles.root, className].filter(Boolean).join(' ')}
    />
  );
}
export type AvatarGroupProps = Pick<
  AvatarGroupAdapterProps,
  'items' | 'label' | 'maxCount' | 'className'
> &
  Pick<AvatarProps, 'size' | 'shape'>;

function AvatarGroup({
  size = 'default',
  shape = 'circle',
  className,
  ...props
}: AvatarGroupProps) {
  return (
    <AvatarGroupAdapter
      {...props}
      className={[styles.group, className].filter(Boolean).join(' ')}
      popupClassName={`${popoverPresentation.root} ${styles.popup}`}
      renderAvatar={({ name, src, fallback }, decorative) => (
        <AvatarComponent
          name={name}
          src={src}
          fallback={fallback}
          decorative={decorative}
          shape={shape}
          size={decorative ? 'compact' : size}
        />
      )}
      renderTrigger={(trigger, count) => (
        <Button
          {...trigger}
          variant="secondary"
          className={styles.more}
          data-avatar-size={size}
          data-shape={shape}
        >
          +{count}
        </Button>
      )}
    />
  );
}

export const Avatar = Object.assign(AvatarComponent, { Group: AvatarGroup });
