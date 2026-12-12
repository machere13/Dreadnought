import { Fragment, type ReactNode } from 'react';
import { getAvatarGroupState } from '@dreadnought/core';
import { PopoverAdapter, type PopoverTriggerProps } from '../../Overlays/Popover/index.ts';
import { AvatarAdapter, type AvatarAdapterProps } from './AvatarAdapter.tsx';

export type AvatarGroupItem = Pick<AvatarAdapterProps, 'name' | 'src' | 'fallback'> & {
  id: string | number;
};

export interface AvatarGroupAdapterProps {
  items: readonly AvatarGroupItem[];
  label: string;
  maxCount?: number;
  className?: string;
  popupClassName?: string;
  renderAvatar?: (item: AvatarGroupItem, decorative: boolean) => ReactNode;
  renderTrigger?: (trigger: PopoverTriggerProps, count: number) => ReactNode;
}

function renderMember({ name, src, fallback }: AvatarGroupItem, decorative: boolean) {
  return <AvatarAdapter name={name} src={src} fallback={fallback} decorative={decorative} />;
}

export function AvatarGroupAdapter({
  items,
  label,
  maxCount,
  className,
  popupClassName,
  renderAvatar = renderMember,
  renderTrigger = (trigger, count) => <button {...trigger}>+{count}</button>,
}: AvatarGroupAdapterProps) {
  const { visible, overflow } = getAvatarGroupState(items, maxCount);
  if (!items.length) return null;
  return (
    <div role="group" aria-label={label} data-ui="avatar-group" className={className}>
      {visible.map((item) => (
        <Fragment key={item.id}>{renderAvatar(item, false)}</Fragment>
      ))}
      {overflow.length > 0 && (
        <PopoverAdapter
          className={popupClassName}
          aria-label={label}
          content={() => (
            <ul data-slot="members">
              {overflow.map((item) => (
                <li key={item.id}>
                  {renderAvatar(item, true)}
                  <span>{item.name}</span>
                </li>
              ))}
            </ul>
          )}
        >
          {(trigger) =>
            renderTrigger(
              {
                ...trigger,
                'aria-label': `${label}, показать ещё ${overflow.length}`,
              },
              overflow.length,
            )
          }
        </PopoverAdapter>
      )}
    </div>
  );
}
