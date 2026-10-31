import { useSplitter } from '@dreadnought/react/logic';

export function SplitterCompositionDemo() {
  const splitter = useSplitter({ defaultSize: 180, minSize: 100, minSecondarySize: 100 });
  return (
    <div {...splitter.getRootProps({ style: { height: 200 } })}>
      <section {...splitter.getPrimaryProps({ style: { padding: 16 } })}>Навигация</section>
      <div
        {...splitter.getSeparatorProps({
          'aria-label': 'Ширина навигации',
          style: { background: '#666' },
        })}
      />
      <article {...splitter.getSecondaryProps({ style: { padding: 16 } })}>
        Свой контент с готовым поведением границы.
      </article>
    </div>
  );
}
