import { useEffect, useRef, useState } from 'react';
import { pause } from './fixtures.ts';

export type ChatMessage = {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  phase: 'streaming' | 'done' | 'stopped' | 'error';
  source?: boolean;
};
const chunks = [
  'Библиотека состоит из трёх слоёв. ',
  'Core содержит независимые механизмы и модели. ',
  'React-адаптеры добавляют состояние, события и доступность. ',
  'UI-компоненты добавляют оформление через токены темы. ',
  'Можно использовать готовый компонент или собрать собственный из публичных частей. ',
  'Подробности приведены в источнике «Архитектура».',
];
export function useSourceChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [busy, setBusy] = useState(false);
  const [failNext, setFailNext] = useState(false);
  const active = useRef<{ controller: AbortController; id: number } | null>(null);
  const sequence = useRef(1);
  useEffect(() => () => active.current?.controller.abort(), []);
  async function run(id: number, fail: boolean) {
    const controller = new AbortController();
    active.current = { controller, id };
    setBusy(true);
    setMessages((current) =>
      current.map((message) =>
        message.id === id ? { ...message, text: '', phase: 'streaming', source: false } : message,
      ),
    );
    try {
      for (let index = 0; index < chunks.length; index++) {
        await pause(180, controller.signal);
        if (controller.signal.aborted) return;
        if (fail && index === 2) throw new Error('Fixture failure');
        setMessages((current) =>
          current.map((message) =>
            message.id === id ? { ...message, text: message.text + chunks[index] } : message,
          ),
        );
      }
      setMessages((current) =>
        current.map((message) =>
          message.id === id ? { ...message, phase: 'done', source: true } : message,
        ),
      );
    } catch {
      if (!controller.signal.aborted)
        setMessages((current) =>
          current.map((message) => (message.id === id ? { ...message, phase: 'error' } : message)),
        );
    } finally {
      if (active.current?.controller === controller) {
        active.current = null;
        setBusy(false);
      }
    }
  }
  function send(text: string) {
    if (active.current || !text.trim()) return false;
    const userId = sequence.current++;
    const id = sequence.current++;
    setMessages((current) => [
      ...current,
      { id: userId, role: 'user', text: text.trim(), phase: 'done' },
      { id, role: 'assistant', text: '', phase: 'streaming' },
    ]);
    setFailNext(false);
    void run(id, failNext);
    return true;
  }
  function stop() {
    const request = active.current;
    if (!request) return;
    request.controller.abort();
    active.current = null;
    setBusy(false);
    setMessages((current) =>
      current.map((message) =>
        message.id === request.id ? { ...message, phase: 'stopped' } : message,
      ),
    );
  }
  function retry() {
    const last = messages[messages.length - 1];
    if (active.current || !last || !['stopped', 'error'].includes(last.phase)) return;
    void run(last.id, false);
  }
  function reset(long = false) {
    stop();
    setMessages(
      long
        ? Array.from({ length: 40 }, (_, index) => ({
            id: sequence.current++,
            role: index % 2 ? ('assistant' as const) : ('user' as const),
            text:
              index % 2
                ? 'Готовые компоненты используют публичные механизмы библиотеки. Их можно сочетать и заменять отдельные части.'
                : `Вопрос ${Math.floor(index / 2) + 1}: как собрать интерфейс?`,
            phase: 'done' as const,
          }))
        : [],
    );
  }
  return { messages, busy, failNext, setFailNext, send, stop, retry, reset };
}
