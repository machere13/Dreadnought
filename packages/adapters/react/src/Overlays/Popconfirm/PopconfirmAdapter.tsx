import { useId, useLayoutEffect, useReducer, useRef } from 'react';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { getPopconfirmState } from '@dreadnought/core';
import { PopoverAdapter } from '../Popover/index.ts';
import type { PopoverAdapterProps } from '../Popover/index.ts';

type ActionProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: string };

export type PopconfirmAdapterProps = Pick<
  PopoverAdapterProps,
  'children' | 'placement' | 'arrow' | 'autoAdjustOverflow' | 'disabled' | 'className'
> & {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  pendingLabel?: string;
  errorMessage?: string;
  onConfirm: () => void | Promise<void>;
  renderAction?: (kind: 'cancel' | 'confirm', props: ActionProps) => ReactNode;
};

export function PopconfirmAdapter({
  title,
  description,
  confirmLabel = 'Подтвердить',
  cancelLabel = 'Отмена',
  pendingLabel = 'Выполняется…',
  errorMessage = 'Не удалось выполнить действие. Попробуйте ещё раз.',
  onConfirm,
  renderAction = (_, props) => <button {...props} />,
  children,
  ...popover
}: PopconfirmAdapterProps) {
  const titleId = useId();
  const descriptionId = useId();
  const [state, dispatch] = useReducer(getPopconfirmState, { open: false, status: 'idle' });
  const inFlight = useRef(false);
  const pending = state.status === 'pending';

  useLayoutEffect(() => {
    if (popover.disabled && state.open) dispatch('dismiss');
  }, [popover.disabled, state.open]);

  async function confirm() {
    if (inFlight.current) return;
    inFlight.current = true;
    dispatch('confirm');
    try {
      await onConfirm();
      dispatch('resolve');
    } catch {
      dispatch('reject');
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <PopoverAdapter
      {...popover}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      open={state.open}
      onOpenChange={(open) => dispatch(open ? 'open' : 'dismiss')}
      content={({ close }) => (
        <div data-ui="popconfirm">
          <strong id={titleId}>{title}</strong>
          {description && <div id={descriptionId}>{description}</div>}
          {state.status === 'error' && <div role="alert">{errorMessage}</div>}
          <div data-slot="actions">
            {renderAction('cancel', {
              type: 'button',
              children: cancelLabel,
              onClick: close,
              disabled: pending,
            })}
            {renderAction('confirm', {
              type: 'button',
              children: pending ? pendingLabel : confirmLabel,
              onClick: confirm,
              'aria-disabled': pending || undefined,
            })}
          </div>
        </div>
      )}
    >
      {children}
    </PopoverAdapter>
  );
}
