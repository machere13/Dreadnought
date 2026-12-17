import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '@dreadnought/ui/react';
import { playDisclosure } from './sound';
import styles from './Film.module.css';

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ':' + String(Math.floor(seconds % 60)).padStart(2, '0');
}

export function Film() {
  const [mode, setMode] = useState<'idle' | 'preview' | 'open'>('idle');
  const [loaded, setLoaded] = useState(false);
  const [paused, setPaused] = useState(true);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(46);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const close = useRef<HTMLButtonElement>(null);
  const open = mode === 'open';

  function position(event: MouseEvent<HTMLElement>) {
    const keyboard = event.type === 'click' && !event.detail;
    const rect = keyboard ? event.currentTarget.getBoundingClientRect() : null;
    const width = Math.min(innerWidth, innerHeight * 16 / 9);
    return {
      x: rect ? rect.left + rect.width / 2 : event.clientX,
      y: rect ? rect.top + rect.height / 2 : event.clientY,
      scale: Math.min(320 / width, .6),
    };
  }
  const origin = useRef({ x: 0, y: 0, scale: 0 });
  function preview(event: React.PointerEvent<HTMLElement>) {
    if (open || event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    origin.current = position(event);
    if (!loaded) setLoaded(true);
    if (mode !== 'preview') setMode('preview');
    if (video.current) place(video.current);
  }
  function place(node: HTMLVideoElement) {
    const { x, y, scale } = origin.current;
    node.style.setProperty('--x', x + 'px');
    node.style.setProperty('--y', y + 'px');
    node.style.setProperty('--scale', String(scale));
  }
  useLayoutEffect(() => {
    if (video.current) place(video.current);
  }, [loaded]);
  function launch(event: MouseEvent<HTMLElement>) {
    trigger.current = event.currentTarget;
    if (mode !== 'preview') origin.current = { ...position(event), scale: .02 };
    if (video.current) place(video.current);
    setFailed(false);
    setTime(0);
    setLoaded(true);
    setMode('open');
    playDisclosure(true);
  }
  function dismiss() {
    setMode('idle');
    playDisclosure(false);
  }
  function toggle() {
    const film = video.current!;
    if (film.paused) void film.play().catch(() => setPaused(true));
    else film.pause();
  }
  useEffect(() => {
    const film = video.current;
    if (!film) return;
    if (!open) return;
    const background = document.querySelectorAll<HTMLElement>('body > :is(header,main,footer,astro-island):not([inert])');
    background.forEach(node => node.inert = true);
    close.current?.focus({ preventScroll: true });
    // Let decoding overlap the last part of the ease-out, after the fast zoom.
    let pending = true;
    const cancelStart = () => { pending = false; };
    film.addEventListener('play', cancelStart, { once: true });
    const expansion = film.getAnimations().find(animation =>
      'transitionProperty' in animation && animation.transitionProperty === 'transform');
    let frame = 0;
    const start = () => {
      if (!pending) return;
      const progress = expansion?.effect?.getComputedTiming().progress;
      if (expansion?.playState === 'running' && progress != null && progress < .96) {
        frame = requestAnimationFrame(start);
        return;
      }
      void film.play().catch(() => setPaused(true));
    };
    start();
    function key(event: KeyboardEvent) {
      if (event.key === 'Escape') dismiss();
      if (event.target instanceof HTMLInputElement) return;
      if (event.key === ' ' || event.key === 'k') {
        event.preventDefault();
        toggle();
      }
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        film!.currentTime += event.key === 'ArrowRight' ? 5 : -5;
      }
    }
    document.addEventListener('keydown', key);
    return () => {
      cancelStart();
      cancelAnimationFrame(frame);
      film.removeEventListener('play', cancelStart);
      film.pause();
      film.load();
      document.removeEventListener('keydown', key);
      background.forEach(node => node.inert = false);
      trigger.current?.focus({ preventScroll: true });
    };
  }, [mode, open]);

  return <>
    <Button className="watch" onPointerMove={preview}
      onPointerLeave={() => setMode(current => current === 'preview' ? 'idle' : current)}
      onClick={launch} icon={
        <svg aria-hidden="true" viewBox="0 0 24 24" width="1.15em" height="1.15em" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 8v8l6-4z" fill="currentColor" />
        </svg>
      }>
      Демо <small>0:46</small>
    </Button>
    {loaded && createPortal(
      <div className={styles.player} data-mode={mode} data-film-open={open || undefined} aria-hidden={!open} data-lenis-prevent="">
        <video ref={video} muted playsInline preload="auto" poster="/demo/select-preview.webp" src={open ? '/demo/select.mp4' : undefined}
          aria-label="Поиск Select, перенос кода и изменение доступности участника"
          onClick={toggle} onError={() => setFailed(true)}
          onLoadedMetadata={e => setDuration(e.currentTarget.duration)}
          onTimeUpdate={e => { if (open) setTime(e.currentTarget.currentTime); }}
          onPlay={() => setPaused(false)} onPause={() => setPaused(true)} />
        {open && <>
          <button ref={close} className={styles.close} onClick={dismiss} aria-label="Закрыть демо">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg>
          </button>
          {failed ? <p>Не удалось загрузить видео</p> :
            <div className={styles.controls}>
              <button onClick={toggle} aria-label={paused ? 'Воспроизвести' : 'Пауза'}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
                  <path d={paused ? 'M6 4v16l13-8z' : 'M6 5h3v14H6zM15 5h3v14h-3z'} />
                </svg>
              </button>
              <span>{clock(time)}</span>
              <input aria-label="Позиция видео" type="range" min="0" max={duration} step=".1" value={time}
                aria-valuetext={clock(time)} style={{ backgroundSize: (100 * time / duration) + '% 3px, 100% 3px' }}
                onChange={e => { video.current!.currentTime = e.target.valueAsNumber; setTime(e.target.valueAsNumber); }} />
              <span>{clock(duration)}</span>
            </div>}
        </>}
      </div>, document.body)}
  </>;
}
