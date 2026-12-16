import { useEffect, useRef } from 'react';
import { Button, Dropdown, Icon } from '@dreadnought/ui/react';
import styles from './LandingHeader.module.css';
import { playDisclosure } from './sound';
import { SoundToggle } from './SoundToggle';

const sections = [
  { value: 'components', label: 'Компоненты' },
  { value: 'layers', label: 'Архитектура' },
  { value: 'ai', label: 'Для ИИ' },
].map((section) => ({ ...section, href: '#' + section.value }));

export function LandingHeader() {
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    const style = element.style;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = 0;
    let progress = 0;
    let target = 0;

    function tick(time: number) {
      const elapsed = Math.min(64, time - previous);
      previous = time;
      progress += (target - progress) * (1 - Math.exp(-elapsed / 65));
      if (Math.abs(target - progress) < 0.0005) progress = target;
      style.setProperty('--collapse', String(progress));
      frame = progress === target ? 0 : requestAnimationFrame(tick);
    }

    function update() {
      const position = Math.min(1, Math.max(0, window.scrollY / 220));
      const next = reduced.matches ? Number(position > 0.25) : position * position * (3 - 2 * position);
      if (previous && next === target && !frame) return;
      target = next;
      if (reduced.matches || !previous) progress = target;
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    update();
    window.addEventListener('scroll', update, { passive: true });
    reduced.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      reduced.removeEventListener('change', update);
    };
  }, []);

  return (
    <nav ref={bar} aria-label="Основная навигация" className={styles.bar}>
      <a href="#top" className={styles.logo} aria-label="Dreadnought — наверх">
        <img width="30" height="30" src="/brand/dreadnought-mark-light.svg" alt="" />
        <span>Dreadnought</span>
      </a>
      <div className={styles.links}>
        {sections.map(({ value, label, href }) => (
          <a key={value} href={href}>{label}</a>
        ))}
      </div>
      <div className={styles.actions}>
        <SoundToggle />
        <Button href="/getting-started/" className={styles.docs}>
          Документация <span aria-hidden="true">↗</span>
        </Button>
      </div>
      <div className={styles.mobile}>
        <Dropdown onOpenChange={playDisclosure} items={sections} placement="bottomRight" aria-label="Разделы страницы">
          {(trigger) => (
            <Button {...trigger} variant="ghosted" icon={<Icon name="menu" />} aria-label="Меню" />
          )}
        </Dropdown>
      </div>
    </nav>
  );
}
