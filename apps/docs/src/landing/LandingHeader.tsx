import { useEffect, useRef } from 'react';
import { Button, Dropdown, Icon } from '@dreadnought/ui/react';
import styles from './LandingHeader.module.css';
import { playDisclosure } from './sound';

const sections = [
  { value: 'screens', label: 'Примеры' },
  { value: 'layers', label: 'Архитектура' },
  { value: 'ai', label: 'Для ИИ' },
].map((section) => ({ ...section, href: '#' + section.value }));

export function LandingHeader() {
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!bar.current) return;
    const element = bar.current;
    const style = element.style;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = 0;
    let progress = 0;
    let target = 0;
    let pivot = window.scrollY;
    let hidden = false;
    let idle: number | undefined;
    const screens = document.getElementById('screens');
    let screensTop = Infinity;

    function measure() {
      if (screens) screensTop = screens.getBoundingClientRect().top + window.scrollY;
      update();
    }

    function setHidden(value: boolean) {
      if (hidden === value) return;
      hidden = value;
      pivot = window.scrollY;
      element.toggleAttribute('data-hidden', value);
    }

    function tick(time: number) {
      const elapsed = Math.min(64, time - previous);
      previous = time;
      progress += (target - progress) * (1 - Math.exp(-elapsed / 65));
      if (Math.abs(target - progress) < 0.0005) progress = target;
      style.setProperty('--collapse', String(progress));
      frame = progress === target ? 0 : requestAnimationFrame(tick);
    }

    function update() {
      const y = Math.max(0, window.scrollY);
      clearTimeout(idle);
      if (y < screensTop) {
        setHidden(false);
        pivot = 0;
      } else {
        pivot = hidden ? Math.max(pivot, y) : Math.min(pivot, y);
        setHidden(hidden ? pivot - y < 8 : y - pivot > 24);
        if (!hidden) idle = window.setTimeout(() => setHidden(true), 1500);
      }
      const position = Math.min(1, y / 220);
      const next = reduced.matches ? Number(position > 0.25) : position * position * (3 - 2 * position);
      if (previous && next === target && !frame) return;
      target = next;
      if (reduced.matches || !previous) progress = target;
      if (!frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }

    const observer = new ResizeObserver(measure);
    const hero = document.querySelector('[aria-labelledby="product-name"]');
    if (hero) observer.observe(hero);
    measure();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', measure);
    reduced.addEventListener('change', update);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(idle);
      observer.disconnect();
      window.removeEventListener('resize', measure);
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
        <Button href="/" className={styles.docs}>
          Документация
        </Button>
      </div>
      <div className={styles.mobile}>
        <Dropdown onOpenChange={playDisclosure} items={sections} placement="bottomRight" aria-label="Разделы страницы">
          {(trigger) => (
            <Button {...trigger} aria-controls={trigger['aria-expanded'] ? trigger['aria-controls'] : undefined}
              variant="ghosted" icon={<Icon name="menu" />} aria-label="Меню" />
          )}
        </Dropdown>
      </div>
    </nav>
  );
}
