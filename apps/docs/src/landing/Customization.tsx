import { useEffect, useRef, useState } from 'react';
import { Button, Slider, Switch } from '@dreadnought/ui/react';
import styles from './Customization.module.css';

const themes = [
  { id: 'graphite', name: 'Графит' },
  { id: 'paper', name: 'Бумага' },
  { id: 'studio', name: 'Студия' },
];

function Player() {
  const audio = useRef<HTMLAudioElement>(null);
  const [volume, setVolume] = useState(40);
  const [speed, setSpeed] = useState(1);
  const [loop, setLoop] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = audio.current!;
    player.volume = volume / 100;
    player.playbackRate = speed;
  }, [volume, speed]);

  useEffect(() => {
    const player = audio.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) player.pause();
    });
    observer.observe(player.parentElement!);
    return () => {
      observer.disconnect();
      player.pause();
    };
  }, []);

  async function toggle() {
    const player = audio.current!;
    if (!player.paused) return player.pause();
    setFailed(false);
    try {
      await player.play();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setFailed(true);
    }
  }

  return (
    <div className={styles.player} role="group" aria-label="Аудиоплеер">
      <audio ref={audio} src="/audio/abyss-preview.mp3" preload="none" loop={loop}
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <div className={styles.track}>
        <div className={styles.record} data-playing={playing} aria-hidden="true" />
        <div><h3>Abyss</h3>Dreadnought</div>
        <span>0:08</span>
      </div>
      <div>
        <div className={styles.row}>Громкость <span>{volume}%</span></div>
        <Slider aria-label="Громкость трека" value={volume} onValueChange={setVolume} />
      </div>
      <div>
        <div className={styles.row}>Скорость <span>{speed.toLocaleString('ru-RU')}×</span></div>
        <Slider aria-label="Скорость" min={0.5} max={2} step={0.25} value={speed} onValueChange={setSpeed} />
      </div>
      <Switch checked={loop} onChange={event => setLoop(event.currentTarget.checked)}>Повторять</Switch>
      <div className={styles.actions}>
        <Button onClick={toggle}>{playing ? 'Пауза' : 'Слушать'}</Button>
        <Button variant="outlined" onClick={() => {
          setSpeed(1);
          setVolume(40);
          setLoop(false);
          audio.current!.currentTime = 0;
        }}>Сбросить</Button>
      </div>
      {failed && <span role="alert">Не удалось воспроизвести трек</span>}
    </div>
  );
}

export function Customization() {
  const stage = useRef<HTMLDivElement>(null);
  const [theme, setTheme] = useState(0);

  useEffect(() => {
    const element = stage.current!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let previous = -1;
    function update() {
      if (reduced.matches) return;
      const { top, height } = element.getBoundingClientRect();
      const travel = height - element.firstElementChild!.getBoundingClientRect().height;
      const progress = travel > 0 ? -top / travel : (window.innerHeight - top) / (window.innerHeight + height);
      const index = Math.max(0, Math.min(themes.length - 1, Math.floor(progress * themes.length)));
      if (index !== previous) {
        previous = index;
        setTheme(index);
      }
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className={styles.stage} ref={stage}>
      <div className={styles.frame} data-theme={themes[theme]!.id}>
        <div className={styles.copy}>
          <h2 id="theme-title">Один плеер <br />Три темы</h2>
          <p>Дизайн-токены задают цвета, скругления и размеры элементов. Настройки плеера сохраняются при смене темы</p>
          <div className={styles.choices} role="group" aria-label="Тема плеера">
            {themes.map(({ id, name }, index) => (
              <Button key={id} aria-pressed={theme === index} variant={theme === index ? 'primary' : 'ghosted'}
                onClick={() => setTheme(index)}>{name}</Button>
            ))}
          </div>
        </div>
        <Player />
      </div>
    </div>
  );
}
