import { useState } from 'react';
import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { getAvatarState, type AvatarOptions } from '@dreadnought/core';

export type AvatarAdapterProps = AvatarOptions &
  Omit<ComponentPropsWithoutRef<'span'>, 'children' | 'dangerouslySetInnerHTML' | 'role'> & {
    src?: string;
    fallback?: ReactNode;
  };

function AvatarImage({ src, fallback }: { src: string; fallback: ReactNode }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <>{fallback}</>;
  return (
    <img
      src={src}
      alt=""
      ref={(image) => {
        if (image?.complete && image.naturalWidth === 0) setFailed(true);
      }}
      onError={() => setFailed(true)}
    />
  );
}

export function AvatarAdapter({ name, decorative, src, fallback, ...props }: AvatarAdapterProps) {
  const { initials, rootProps } = getAvatarState({ name, decorative });
  const content = fallback ?? initials;
  return (
    <span {...props} {...rootProps} data-ui="avatar">
      {src?.trim() ? <AvatarImage key={src} src={src} fallback={content} /> : content}
    </span>
  );
}
