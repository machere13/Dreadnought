import { useLayoutEffect, useRef, useState } from 'react';
import { Alert, Button, Card, Checkbox, FormField, Input, Modal } from '@dreadnought/ui/react';
import { useSourceChat } from './useSourceChat.ts';
import common from './scenarios.module.css';
import styles from './analytics-chat.module.css';

export function SourceChatScreen() {
  const chat = useSourceChat();
  const [input, setInput] = useState('');
  const [following, setFollowing] = useState(true);
  const follow = useRef(true);
  const log = useRef<HTMLDivElement>(null);
  const composer = useRef<HTMLInputElement>(null);
  useLayoutEffect(() => {
    if (follow.current && log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [chat.messages]);
  function reset(long = false) {
    follow.current = !long;
    setFollowing(!long);
    if (log.current) log.current.scrollTop = 0;
    chat.reset(long);
  }
  const last = chat.messages[chat.messages.length - 1];
  return (
    <div className={common.screen}>
      <header className={common.heading}>
        <div>
          <p className={common.eyebrow}>Рабочее пространство</p>
          <h1>Чат с источниками</h1>
          <p>Локальная запись ответа: без подключения к модели.</p>
        </div>
        <div className={common.actions}>
          <Button variant="outlined" onClick={() => reset(true)}>
            Показать длинную историю
          </Button>
          <Button variant="ghosted" onClick={() => reset()}>
            Очистить чат
          </Button>
        </div>
      </header>
      <Card>
        <div className={common.stack}>
          <div
            ref={log}
            role="log"
            aria-label="История сообщений"
            aria-live="off"
            tabIndex={0}
            className={styles.history}
            onScroll={(event) => {
              const element = event.currentTarget;
              follow.current =
                element.scrollHeight - element.scrollTop - element.clientHeight <= 24;
              setFollowing(follow.current);
            }}
          >
            {!chat.messages.length && (
              <p className={common.muted}>
                Спросите, как устроена библиотека. Ответ появится по частям, затем можно открыть
                источник.
              </p>
            )}
            {chat.messages.map((message) => (
              <article
                key={message.id}
                className={message.role === 'user' ? styles.userMessage : styles.assistantMessage}
                aria-label={message.role === 'user' ? 'Ваше сообщение' : 'Ответ помощника'}
              >
                <p className={styles.author}>{message.role === 'user' ? 'Вы' : 'Помощник'}</p>
                <p>{message.text || 'Готовлю ответ…'}</p>
                {message.phase === 'stopped' && <p className={common.muted}>Ответ остановлен</p>}
                {message.phase === 'error' && (
                  <Alert
                    type="error"
                    title="Не удалось завершить ответ"
                    description="Можно повторить этот ответ, сохранив вопрос."
                  />
                )}
                {message.source && (
                  <Modal
                    title="Архитектура"
                    content={
                      <p>
                        Библиотека разделена на три слоя: Core — независимые механизмы; React —
                        поведение и доступность; UI — оформление. Это локальный источник для
                        демонстрации.
                      </p>
                    }
                  >
                    {(trigger) => (
                      <Button
                        {...trigger}
                        variant="outlined"
                        size="compact"
                        aria-label="Источник: Архитектура"
                      >
                        Архитектура ↗
                      </Button>
                    )}
                  </Modal>
                )}
              </article>
            ))}
          </div>
          {!following && (
            <Button
              variant="outlined"
              onClick={() => {
                follow.current = true;
                setFollowing(true);
                if (log.current) {
                  log.current.focus({ preventScroll: true });
                  log.current.scrollTop = log.current.scrollHeight;
                }
              }}
            >
              К последнему сообщению
            </Button>
          )}
          <p role="status">
            {chat.busy
              ? 'Ответ поступает'
              : last?.phase === 'error'
                ? 'Ошибка ответа'
                : last?.phase === 'stopped'
                  ? 'Ответ остановлен'
                  : last?.source
                    ? 'Ответ готов'
                    : 'Готов к вопросу'}
          </p>
          {!chat.busy && last && ['stopped', 'error'].includes(last.phase) && (
            <Button
              variant="outlined"
              onClick={() => {
                chat.retry();
                composer.current?.focus();
              }}
            >
              Повторить ответ
            </Button>
          )}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (chat.send(input)) {
                setInput('');
                composer.current?.focus();
              }
            }}
            className={common.stack}
          >
            <FormField label="Сообщение">
              {(control) => (
                <Input
                  {...control}
                  ref={composer}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Как устроена библиотека?"
                />
              )}
            </FormField>
            <div className={common.actions}>
              <Button type="submit" disabled={chat.busy || !input.trim()}>
                Отправить
              </Button>
              {chat.busy && (
                <Button
                  type="button"
                  variant="outlined"
                  onClick={() => {
                    chat.stop();
                    composer.current?.focus();
                  }}
                >
                  Остановить
                </Button>
              )}
            </div>
            <Checkbox
              checked={chat.failNext}
              onChange={(event) => chat.setFailNext(event.currentTarget.checked)}
            >
              Ошибка следующего ответа
            </Checkbox>
          </form>
        </div>
      </Card>
    </div>
  );
}
