import { useEffect, useRef, useState } from 'react';
import { Button } from '@dreadnought/ui/react';
import styles from './LandingHeader.module.css';
import { playDisclosure } from './sound';

const mobileSections = [
  { value: 'screens', label: 'Примеры' },
  { value: 'layers', label: 'Архитектура' },
  { value: 'customization', label: 'Оформление' },
  { value: 'ai', label: 'Для ИИ' },
  { value: 'faq', label: 'Частые вопросы' },
].map((section) => ({ ...section, href: '#' + section.value }));

const sections = mobileSections.filter(({ value }) => value !== 'customization' && value !== 'faq');

export function LandingHeader() {
  const bar = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const wide = matchMedia('(min-width: 681px)');
    const close = () => setOpen(false);
    function outside(event: Event) {
      if (!bar.current?.contains(event.target as Node)) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      close();
      toggle.current?.focus({ preventScroll: true });
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    window.addEventListener('scroll', close, { passive: true });
    wide.addEventListener('change', close);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
      window.removeEventListener('scroll', close);
      wide.removeEventListener('change', close);
    };
  }, [open]);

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
    <nav ref={bar} aria-label="Основная навигация" className={styles.bar}
      onClick={event => {
        if (open && (event.target as Element).closest('a')) setOpen(false);
      }}>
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
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="mobile-links"
          aria-label="Меню" onClick={() => {
            playDisclosure(!open);
            setOpen(!open);
          }} />
        <div id="mobile-links" className={styles.panel} inert={!open}>
          <div>
            {mobileSections.map(({ href, label }) => <a key={href} href={href}>{label}</a>)}
          </div>
        </div>
      </div>
    </nav>
  );
}
