export type StepStatus = 'pending' | 'current' | 'complete';

export type StepsStateOptions = {
  items: readonly { disabled?: boolean }[];
  current: number;
};

export type StepState = {
  number: number;
  status: StepStatus;
  canActivate: boolean;
};

export function getStepsState({ items, current }: StepsStateOptions): StepState[] {
  const requested = Number.isFinite(current) ? Math.trunc(current) : 1;
  const active = Math.max(1, Math.min(requested, items.length));

  return items.map(({ disabled }, index) => {
    const number = index + 1;
    const status = number === active ? 'current' : number < active ? 'complete' : 'pending';
    return { number, status, canActivate: status !== 'current' && !disabled };
  });
}
