export type EmptyReason = 'empty' | 'no-results';

export type EmptyStateOptions = {
  reason?: EmptyReason;
  announce?: boolean;
};

export function getEmptyState({ reason = 'empty', announce = false }: EmptyStateOptions = {}) {
  return {
    reason,
    messageProps: { role: announce ? ('status' as const) : undefined },
  };
}
