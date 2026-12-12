import type { KeyboardEvent } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { buildBarLayout, getCollectionNavigation } from '@dreadnought/core';
import type { BarChartAdapterProps } from './barChart.types.ts';

type WindowOptions = Pick<
  BarChartAdapterProps,
  'categories' | 'series' | 'domain' | 'orientation' | 'gapRatio'
> & {
  visible: readonly string[];
  minCategorySize: number;
  plotWidth: number;
  plotHeight: number;
};

export function useBarWindow({
  categories,
  series,
  domain,
  orientation,
  gapRatio,
  visible,
  minCategorySize,
  plotWidth,
  plotHeight,
}: WindowOptions) {
  const vertical = orientation !== 'horizontal';
  const extent = vertical ? plotWidth : plotHeight;
  const band = Math.max(
    extent / Math.max(1, categories.length),
    minCategorySize * Math.max(1, visible.length),
  );
  const seriesBounds = useMemo(() => {
    const template = buildBarLayout({
      categories: [{ id: 'band', label: 'band' }],
      series: series
        .filter((item) => visible.includes(item.id))
        .map((item) => ({ id: item.id, label: item.label, values: { band: domain[0] } })),
      domain,
      orientation,
      gapRatio,
      width: vertical ? band : plotWidth,
      height: vertical ? plotHeight : band,
    });
    return new Map(
      template.bars.map((bar) => [
        bar.seriesId,
        {
          position: vertical ? bar.x : bar.y,
          size: vertical ? bar.width : bar.height,
        },
      ]),
    );
  }, [
    series,
    visible,
    domain[0],
    domain[1],
    orientation,
    gapRatio,
    vertical,
    band,
    plotWidth,
    plotHeight,
  ]);
  const maximum = Math.max(0, categories.length * band - extent);
  const [scroll, setScroll] = useState(0);
  const offset = Math.min(scroll, maximum);
  const scrollRef = useRef<HTMLDivElement>(null);
  const pendingFocus = useRef<string | undefined>(undefined);
  const start = Math.max(0, Math.floor(offset / band) - 1);
  const end = Math.min(categories.length, Math.ceil((offset + extent) / band) + 1);
  const categoryIndexes = useMemo(
    () => new Map(categories.map((item, index) => [item.id, index])),
    [categories],
  );
  const navigation = useMemo(
    () =>
      categories.flatMap((category) =>
        series
          .filter(
            (item) =>
              visible.includes(item.id) &&
              Object.hasOwn(item.values, category.id) &&
              item.values[category.id] !== null,
          )
          .map((item) => ({ value: JSON.stringify([item.id, category.id]) })),
      ),
    [categories, series, visible],
  );
  const layout = useMemo(() => {
    const window = categories.slice(start, end);
    const selected = series
      .filter((item) => visible.includes(item.id))
      .map((item) => ({
        ...item,
        values: Object.fromEntries(
          window
            .filter((category) => Object.hasOwn(item.values, category.id))
            .map((category) => [category.id, item.values[category.id]]),
        ),
      }));
    const result = buildBarLayout({
      categories: window,
      series: selected,
      domain,
      orientation,
      gapRatio,
      width: vertical ? Math.max(1, window.length * band) : plotWidth,
      height: vertical ? plotHeight : Math.max(1, window.length * band),
    });
    const shift = start * band - offset;
    return {
      ...result,
      width: plotWidth,
      height: plotHeight,
      categories: result.categories.map((item) => ({ ...item, position: item.position + shift })),
      bars: result.bars.map((bar) => ({
        ...bar,
        x: bar.x + (vertical ? shift : 0),
        y: bar.y + (vertical ? 0 : shift),
      })),
    };
  }, [
    categories,
    series,
    domain[0],
    domain[1],
    orientation,
    gapRatio,
    visible,
    start,
    end,
    band,
    offset,
    plotWidth,
    plotHeight,
    vertical,
  ]);
  const elements = useRef(new Map<string, SVGGElement>());
  function reveal(categoryId: string, seriesId: string) {
    const bounds = seriesBounds.get(seriesId)!;
    const position = categoryIndexes.get(categoryId)! * band + bounds.position;
    const next = Math.max(
      0,
      Math.min(
        maximum,
        position < offset
          ? position
          : position + bounds.size > offset + extent
            ? position + bounds.size - extent
            : offset,
      ),
    );
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = vertical ? next : 0;
      scrollRef.current.scrollTop = vertical ? 0 : next;
    }
    setScroll(next);
  }
  useEffect(() => {
    if (pendingFocus.current) {
      elements.current.get(pendingFocus.current)?.focus();
      pendingFocus.current = undefined;
    }
  });
  useEffect(() => {
    setScroll(0);
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = 0;
      scrollRef.current.scrollTop = 0;
    }
  }, [categories, orientation]);
  useEffect(() => {
    if (scroll > maximum) {
      setScroll(maximum);
      if (scrollRef.current) {
        scrollRef.current.scrollLeft = vertical ? maximum : 0;
        scrollRef.current.scrollTop = vertical ? 0 : maximum;
      }
    }
  }, [scroll, maximum, vertical]);

  function navigate(identity: string, event: KeyboardEvent<SVGGElement>) {
    const next = getCollectionNavigation(navigation, identity, event.key, {
      orientation: vertical ? 'horizontal' : 'vertical',
      loop: false,
    });
    if (next) {
      event.preventDefault();
      const [seriesId, categoryId] = JSON.parse(next) as [string, string];
      pendingFocus.current = next;
      reveal(categoryId, seriesId);
    }
    return next;
  }

  return { layout, band, scrollRef, setScroll, elements, reveal, navigate };
}
