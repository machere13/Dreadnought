import { useSplitter } from '@dreadnought/react/logic';

export function SplitterCompositionDemo() {
  const splitter = useSplitter({ defaultSize: 104, minSize: 72, minSecondarySize: 88 });
  return (
    <div {...splitter.getRootProps({ style: { height: 200 } })}>
      <section {...splitter.getPrimaryProps({ style: { padding: 8 } })}>Меню</section>
      <div
        {...splitter.getSeparatorProps({
          'aria-label': 'Ширина навигации',
          style: { background: '#666' },
        })}
      />
      <article {...splitter.getSecondaryProps({ style: { padding: 8 } })}>
        Текст статьи
      </article>
    </div>
  );
}
