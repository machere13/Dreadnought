import { useEffect, useReducer, useState } from 'react';
import {
  parseThemePair,
  parseTheme,
  palette,
  rounding,
  density,
  typography,
  type ThemePair,
  type Theme,
} from '@dreadnought/themes/generator';

export type Mode = 'light' | 'dark';
export const presets = [
  { label: 'Графит', dark: '#ececf1', light: '#1b1c20', radius: 8, scale: 1 },
  { label: 'Мята', dark: '#91e7c2', light: '#14634d', radius: 12, scale: 1.1 },
  { label: 'Ирис', dark: '#b8a6ff', light: '#583bbb', radius: 5, scale: 0.9 },
  { label: 'Янтарь', dark: '#ffbd6b', light: '#934609', radius: 0, scale: 1 },
];
export function preset(i: number, mode: Mode) {
  const item = presets[i];
  const accent = item[mode];
  const [success, warning, error] =
    mode === 'dark' ? ['#76d3a0', '#f5bc66', '#ff7575'] : ['#17683c', '#885000', '#b42318'];
  return parseTheme({
    version: 1,
    tokens: {
      ...palette(accent),
      ...density(item.scale),
      ...rounding(item.radius),
      ...typography(14),
      'font-family-ui': 'Inter Variable, sans-serif',
      'color-focus-ring': accent,
      'color-chart-series-1': accent,
      'color-status-success': success,
      'color-status-warning': warning,
      'color-status-error': error,
    },
  });
}
const initial: ThemePair = {
  format: 'dreadnought-themes-v1',
  dark: preset(1, 'dark'),
  light: preset(1, 'light'),
};
type Snapshot = { pair: ThemePair; mode: Mode };
type History = { past: Snapshot[]; present: Snapshot; future: Snapshot[]; group?: string };
type Action =
  | { type: 'edit'; next: Snapshot; group?: string }
  | { type: 'undo' | 'redo' | 'commit' }
  | { type: 'mode'; mode: Mode }
  | { type: 'restore'; pair: ThemePair };
function reduce(state: History, a: Action): History {
  const { present, past, future } = state;
  switch (a.type) {
    case 'edit':
      return {
        past: a.group && state.group === a.group ? past : [...past.slice(-49), present],
        present: a.next,
        future: [],
        group: a.group,
      };
    case 'undo':
      return past.length
        ? { past: past.slice(0, -1), present: past[past.length - 1], future: [present, ...future] }
        : state;
    case 'redo':
      return future.length
        ? { past: [...past, present], present: future[0], future: future.slice(1) }
        : state;
    case 'mode':
      return { ...state, present: { ...present, mode: a.mode }, group: undefined };
    case 'restore':
      return { ...state, present: { ...present, pair: a.pair } };
    case 'commit':
      return { ...state, group: undefined };
  }
}
const key = 'dreadnought.builder.v1';
type Saved = { name: string; pair: ThemePair };
export function useThemeWorkspace() {
  const [history, dispatch] = useReducer(reduce, {
    past: [],
    future: [],
    present: { pair: initial, mode: 'dark' },
  });
  const { pair, mode } = history.present;
  const [saved, setSaved] = useState<Saved[]>([]);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const data = JSON.parse(raw);
        const draft = parseThemePair(data.draft);
        const list = data.saved.map((s: Saved) => ({
          name: String(s.name),
          pair: parseThemePair(s.pair),
        }));
        setSaved(list);
        dispatch({ type: 'restore', pair: draft });
        if (data.mode === 'light') dispatch({ type: 'mode', mode: 'light' });
      }
      setReady(true);
    } catch {
      setError('Не удалось прочитать локальные темы. Скачайте JSON, чтобы сохранить изменения.');
    }
  }, []);
  useEffect(() => {
    if (!ready) return;
    const persist = () => {
      try {
        localStorage.setItem(key, JSON.stringify({ draft: pair, mode, saved }));
        setError('');
      } catch {
        setError('Браузер не сохранил изменения. Скачайте JSON.');
      }
    };
    const timer = setTimeout(persist, 180);
    window.addEventListener('pagehide', persist);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pagehide', persist);
    };
  }, [pair, mode, saved, ready]);
  const replace = (pair: ThemePair, group?: string) =>
    dispatch({ type: 'edit', next: { pair, mode }, group });
  const change = (theme: Theme, group?: string) => replace({ ...pair, [mode]: theme }, group);
  return {
    history,
    dispatch,
    pair,
    mode,
    theme: pair[mode],
    replace,
    change,
    saved,
    error,
    save: (name: string) => setSaved([{ name, pair }, ...saved.filter((s) => s.name !== name)]),
    remove: (name: string) => setSaved(saved.filter((s) => s.name !== name)),
  };
}
