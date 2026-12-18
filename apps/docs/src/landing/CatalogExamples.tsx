import { useEffect, useRef, useState } from 'react';
import { CodeBlock, DatePicker, Slider, Switch, Tabs } from '@dreadnought/ui/react';
import styles from './CatalogExamples.module.css';

const examples = [
  {
    key: 'slider',
    label: 'Громкость',
    prompt: 'Добавь регулятор громкости с начальным значением 25% и подсказкой в процентах',
    answer: 'Установил громкость на 25%. Перетащите бегунок, чтобы увидеть значение в процентах',
    preview: <Slider aria-label="Громкость" defaultValue={25} name="volume"
      tooltip={{ formatter: value => `${value}%` }} />,
  },
  {
    key: 'datepicker',
    label: 'Период',
    prompt: 'Добавь выбор периода и запрети даты до 1 января 2026 года',
    answer: 'Добавил выбор диапазона. Даты раньше 1 января 2026 года недоступны',
    preview: <DatePicker mode="range" aria-label="Период" minDate="2026-01-01" />,
  },
  {
    key: 'switch',
    label: 'Уведомления',
    prompt: 'Добавь переключатель уведомлений. По умолчанию они включены',
    answer: 'Уведомления включены. Их можно отключить переключателем',
    preview: <Switch name="alerts" defaultChecked>Уведомления</Switch>,
  },
] as const;

type Props = { code: Record<(typeof examples)[number]['key'], string> };

function Conversation({ example, code }: { example: (typeof examples)[number]; code: string }) {
  const { prompt, answer, preview } = example;
  const message = useRef<HTMLParagraphElement>(null);
  const [typed, setTyped] = useState(0);
  const length = Math.min(typed, prompt.length);
  const replyLength = typed - length;
  const ready = replyLength === answer.length;
  const total = prompt.length + answer.length;

  useEffect(() => {
    const element = message.current;
    if (!element) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number;
    let visible = false;
    const intro = document.querySelector('.intro');
    const observer = new IntersectionObserver(([entry]) => {
      visible = (entry?.intersectionRatio ?? 0) >= 0.6;
      start();
    }, { threshold: 0.6 });
    const loader = new MutationObserver(start);

    function start() {
      if (!reduced.matches && (!visible || intro?.isConnected)) return;
      observer.disconnect();
      loader.disconnect();
      window.clearTimeout(timer);
      if (reduced.matches) {
        setTyped(total);
        return;
      }
      let count = 0;
      function type() {
        setTyped(++count);
        if (count === total) return;
        const delay = count === prompt.length ? 480 : count < prompt.length ? 22 : 16;
        timer = window.setTimeout(type, delay);
      }
      type();
    }

    if (intro) loader.observe(document.body, { childList: true });
    observer.observe(element);
    reduced.addEventListener('change', start);
    return () => {
      observer.disconnect();
      loader.disconnect();
      reduced.removeEventListener('change', start);
      window.clearTimeout(timer);
    };
  }, [prompt, total]);

  return (
    <div className={styles.chat}>
      <p className={styles.prompt} ref={message}>
        {prompt.slice(0, length)}<span className={styles.remaining}>{prompt.slice(length)}</span>
      </p>
      <div className={styles.author} data-ready={length === prompt.length}>
        <img src="/brand/dreadnought-mark-light.svg" alt="" width="24" height="24" />
        Dreadnought
        {typed === prompt.length && (
          <span className={styles.dots} aria-hidden="true"><i /><i /><i /></span>
        )}
      </div>
      <div className={styles.reply}>
        <p aria-live="polite" aria-busy={!ready} aria-atomic="true" data-typing={replyLength > 0}>
          {answer.slice(0, replyLength)}<span aria-hidden="true" className={styles.remaining}>{answer.slice(replyLength)}</span>
        </p>
        <div className={styles.result} data-ready={ready}>
          <div className={styles.preview}>{preview}</div>
          <div className={styles.code}>
            <CodeBlock code={code} language="tsx"
              copyLabels={{ copy: 'Копировать', copied: 'Скопировано', error: 'Ошибка копирования' }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export function CatalogExamples({ code }: Props) {
  const [value, setValue] = useState('slider');
  return (
    <div className={styles.demo} data-depth="">
      <Tabs value={value} onValueChange={setValue}>
        <Tabs.List aria-label="Примеры запросов">
          {examples.map(item => (
            <Tabs.Tab key={item.key} value={item.key}>{item.label}</Tabs.Tab>
          ))}
        </Tabs.List>
        {examples.map(item => (
          <Tabs.Panel key={item.key} value={item.key}>
            {value === item.key && <Conversation example={item} code={code[item.key]} />}
          </Tabs.Panel>
        ))}
      </Tabs>
    </div>
  );
}
