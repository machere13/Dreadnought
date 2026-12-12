export interface PopconfirmState {
  open: boolean;
  status: 'idle' | 'pending' | 'error';
}
export type PopconfirmEvent = 'open' | 'dismiss' | 'confirm' | 'resolve' | 'reject';

export function getPopconfirmState(
  state: PopconfirmState,
  event: PopconfirmEvent,
): PopconfirmState {
  switch (event) {
    case 'open':
    case 'dismiss':
      return { open: event === 'open', status: state.status === 'pending' ? 'pending' : 'idle' };
    case 'confirm':
      return state.open ? { open: true, status: 'pending' } : state;
    case 'resolve':
      return state.status === 'pending' ? { open: false, status: 'idle' } : state;
    case 'reject':
      return state.status === 'pending'
        ? { open: state.open, status: state.open ? 'error' : 'idle' }
        : state;
  }
}
