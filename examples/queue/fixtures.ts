export type Participant = { id: number; name: string; email: string; city: string };
export type ParticipantDraft = Omit<Participant, 'id'>;
export type Dataset = 'ready' | 'empty' | 'error';

const people: Participant[] = [
  { id: 1, name: 'Анна Смирнова', email: 'anna@example.com', city: 'Москва' },
  { id: 2, name: 'Марк Петров', email: 'mark@example.com', city: 'Казань' },
  { id: 3, name: 'Нина Орлова', email: 'nina@example.com', city: 'Москва' },
];

export function pause(ms: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const abort = () => {
      clearTimeout(timer);
      reject(new DOMException('Cancelled', 'AbortError'));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', abort);
      resolve();
    }, ms);
    if (signal?.aborted) abort();
    else signal?.addEventListener('abort', abort, { once: true });
  });
}

export async function loadParticipants(mode: Dataset, signal: AbortSignal) {
  await pause(150, signal);
  if (mode === 'error') throw new Error('Unavailable');
  return mode === 'empty' ? [] : people.map((person) => ({ ...person }));
}

export const teams = [
  { value: 'dev', label: 'Разработка' },
  { value: 'design', label: 'Дизайн' },
];
export const projects = {
  dev: [
    { value: 'library', label: 'Библиотека' },
    { value: 'website', label: 'Сайт' },
  ],
  design: [{ value: 'docs', label: 'Документация' }],
};
export type Team = keyof typeof projects;
export type RequestValues = {
  team: Team | null;
  project: string | null;
  code: string;
  note: string;
};

export async function checkCode(value: string, signal: AbortSignal) {
  if (!value.trim()) return 'Введите код заявки';
  await pause(120, signal);
  if (value.trim().toLowerCase() === 'admin') return 'Этот код занят';
}
