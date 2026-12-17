import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { drawScreenArc } from './screenArc';
import { Button, Icon } from '@dreadnought/ui/react';
import { play } from './sound';
import styles from './ScreenGallery.module.css';

const screens = [
  ['files', 'Файловый менеджер'],
  ['board', 'Канбан'],
  ['analytics', 'Аналитика'],
  ['crud', 'Участники'],
  ['dependent-form', 'Заявка на проект'],
  ['chat', 'Чат с источниками'],
];

const count = screens.length;
const wrap = (index: number) => ((index % count) + count) % count;

export function ScreenGallery() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wheelTime = useRef(-Infinity);
  const drag = useRef<{ start: number; position: number; width: number } | null>(null);
  const frame = useRef(0);
  const target = useRef(0);
  const [position, setPosition] = useState(0);
  const active = wrap(Math.round(position));
  const current = useRef(position);

  function draw() {
    if (canvas.current) drawScreenArc(canvas.current, current.current);
  }

  useLayoutEffect(() => {
    current.current = position;
    draw();
  }, [position]);

  useEffect(() => {
    const observer = new ResizeObserver(draw);
    const surface = canvas.current!;
    observer.observe(surface);
    const images = surface.parentElement!.querySelectorAll('img');
    void Promise.allSettled(Array.from(images, image => image.decode())).then(() => {
      if (canvas.current !== surface) return;
      draw();
      surface.dataset.rendered = '';
    });
    draw();
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function move(destination: number) {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const distance = destination - position;
    if (target.current !== destination) play('turn', destination - target.current);
    target.current = destination;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPosition(destination);
      return;
    }
    function tick(now: number) {
      const t = Math.min(1, Math.max(0, (now - start) / 480));
      setPosition(destination - distance * (1 - t) ** 4);
      if (t < 1) frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }

  function release() {
    if (!drag.current) return;
    const origin = Math.round(drag.current.position);
    const distance = position - drag.current.position;
    drag.current = null;
    const direction = Math.sign(distance);
    const nearest = Math.round(position);
    move(Math.abs(distance) > 0.15 && origin === nearest ? origin + direction : nearest);
  }

  return (
    <>
      <div className={styles.heading} data-depth="">
        <h2 id="screens-title">Примеры интерфейсов</h2>
        <div className={styles.controls}>
          <span aria-live="polite" aria-atomic="true">
            <strong>{screens[active][1]}</strong>
            {active + 1} / {screens.length}
          </span>
          <Button
            variant="outlined"
            aria-label="Предыдущий экран"
            aria-controls="screen-list"
            icon={<Icon name="left" />}
            onClick={() => move(target.current - 1)}
          />
          <Button
            variant="outlined"
            aria-label="Следующий экран"
            aria-controls="screen-list"
            icon={<Icon name="right" />}
            onClick={() => move(target.current + 1)}
          />
        </div>
      </div>
      <div
        id="screen-list"
        data-depth=""
        onWheel={(event) => {
          if (drag.current || Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
          const elapsed = event.timeStamp - wheelTime.current;
          wheelTime.current = event.timeStamp;
          if (elapsed > 180) move(target.current + Math.sign(event.deltaX));
        }}
        className={styles.rail}
        role="group"
        aria-labelledby="screens-title"
        tabIndex={0}
        onPointerDown={(event) => {
          if (!event.isPrimary || event.button !== 0) return;
          const node = event.currentTarget;
          cancelAnimationFrame(frame.current);
          node.setPointerCapture(event.pointerId);
          drag.current = { start: event.clientX, position, width: node.children[0].clientWidth };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
          setPosition(start.position + (start.start - event.clientX) / start.width);
        }}
        onLostPointerCapture={release}
        onKeyDown={(event) => {
          if (drag.current || event.altKey || event.metaKey || event.ctrlKey) return;
          const current = target.current;
          const keys: Record<string, number> = {
            ArrowLeft: current - 1,
            ArrowRight: current + 1,
            Home: current - wrap(current),
            End: current - wrap(current) + count - 1,
          };
          if (!(event.key in keys)) return;
          event.preventDefault();
          move(keys[event.key]);
        }}
      >
        {screens.map(([slug, title], index) => {
          return (
            <figure
              key={slug}
              aria-current={index === active ? 'true' : undefined}
              style={{
                visibility: index === active ? 'visible' : 'hidden',
              }}
            >
              <picture>
                <source media="(max-width: 640px)" srcSet={`/screens/${slug}-mobile.webp`} />
                <img
                  src={`/screens/${slug}.webp`}
                  alt={`Снимок экрана «${title}»`}
                  loading="eager"
                  onLoad={draw}
                  draggable={false}
                />
              </picture>
            </figure>
          );
        })}
        <canvas aria-hidden="true" ref={canvas} />
      </div>
    </>
  );
}
