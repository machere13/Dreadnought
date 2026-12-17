import { galleryReady } from './galleryReady';
import { audioTrack } from './media';
import { rememberSound, soundChoice } from './sound';

export async function prepareLanding(intro: HTMLElement) {
  const preference = soundChoice();
  if (preference) intro.dataset.preference = preference;
  intro.querySelector('[data-enable]')?.addEventListener('click', () => rememberSound(true));
  intro.querySelector('[data-mute]')?.addEventListener('click', () => rememberSound(false));

  const meter = intro.querySelector('progress')!;
  const label = intro.querySelector('.intro-meter span')!;
  // Only islands scheduled at startup can be required before the page unlocks.
  const islands = document.querySelectorAll('astro-island[ssr][client="load"]');
  const tasks = [
    ...(preference === 'off' ? [] : [audioTrack()]),
    ...Array.from(document.images, image => image.decode()),
    ...Array.from(islands, island =>
      new Promise(resolve => island.addEventListener('astro:hydrate', resolve, { once: true }))),
    document.fonts.load('460 32px "Inter Variable"', 'Dreadnought Библиотека'),
    galleryReady,
  ];
  let completed = 0;
  let failures = 0;
  await Promise.all(tasks.map(async task => {
    try {
      await task;
    } catch {
      failures++;
    }
    if (!intro.isConnected) return;
    meter.value = Math.floor(++completed * 100 / tasks.length);
    label.textContent = meter.value + '%';
    meter.setAttribute('aria-valuetext', `Завершено ${completed} из ${tasks.length}, ошибок ${failures}`);
  }));
  if (!intro.isConnected) return;
  if (failures) intro.dataset.failures = String(failures);
  intro.dispatchEvent(new Event('prepared'));
}
