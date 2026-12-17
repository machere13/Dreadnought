import { useEffect, useRef, useState } from 'react';
import { drawScreenArc } from './screenArc';
import { Button, Icon } from '@dreadnought/ui/react';
import { reportGalleryReady } from './galleryReady';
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
  const [missing, setMissing] = useState<number[]>([]);
  const [active, setActive] = useState(0);
  const current = useRef(0);
  const pending = useRef<number | null>(null);

  function draw() {
    if (canvas.current) drawScreenArc(canvas.current, current.current);
  }

  function setPosition(position: number) {
    const changed = Math.round(current.current) !== Math.round(position);
    current.current = position;
    if (changed) setActive(wrap(Math.round(position)));
    draw();
  }

  function flushDrag() {
    if (pending.current === null) return;
    setPosition(pending.current);
    pending.current = null;
  }

  useEffect(() => {
    const observer = new ResizeObserver(draw);
    const surface = canvas.current!;
    observer.observe(surface);
    const images = surface.parentElement!.querySelectorAll('img');
    function checkImages() {
      const failed = Array.from(images).flatMap((image, i) =>
        image.complete && !image.naturalWidth ? [i] : []);
      setMissing(failed);
      return failed.length;
    }
    for (const image of images) {
      image.addEventListener('error', checkImages);
      image.addEventListener('load', checkImages);
    }
    void Promise.allSettled(Array.from(images, image => image.decode())).then(() => {
      if (canvas.current !== surface) return;
      draw();
      reportGalleryReady(checkImages());
    });
    draw();
    return () => {
      observer.disconnect();
      for (const image of images) {
        image.removeEventListener('error', checkImages);
        image.removeEventListener('load', checkImages);
      }
    };
  }, []);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function move(destination: number) {
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const distance = destination - current.current;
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
    cancelAnimationFrame(frame.current);
    flushDrag();
    const position = current.current;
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
          if (drag.current || !event.isPrimary || event.button !== 0) return;
          const node = event.currentTarget;
          cancelAnimationFrame(frame.current);
          node.setPointerCapture(event.pointerId);
          drag.current = { start: event.clientX, position: current.current, width: node.children[0].clientWidth };
        }}
        onPointerMove={(event) => {
          const start = drag.current;
          if (!start || !event.currentTarget.hasPointerCapture(event.pointerId)) return;
          if (pending.current === null) frame.current = requestAnimationFrame(flushDrag);
          pending.current = start.position + (start.start - event.clientX) / start.width;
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
        {missing.includes(active) && (
          <span className={styles.unavailable} role="status">Превью недоступно</span>
        )}
      </div>
    </>
  );
}
