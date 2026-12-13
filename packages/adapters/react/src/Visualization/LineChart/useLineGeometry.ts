import { useMemo } from 'react';
import {
  sampleLineLayout,
  getLinePointAtX,
  getClosestLinePoint,
  type LineLayout,
  type LinePoint,
} from '@dreadnought/core';
import type { LineChartAdapterProps } from './lineChart.types.ts';
import { useChartAxes } from '../../shared/useChartAxes.ts';

interface GeometryOptions extends Pick<LineChartAdapterProps, 'series' | 'xDomain'> {
  source: LineLayout;
  width: number;
  height: number;
  visible: readonly string[];
}
export function useLineGeometry({
  width,
  height,
  series,
  source,
  visible,
  xDomain,
}: GeometryOptions) {
  const axes = useChartAxes(width, 48);
  const left = axes.left;
  const top = 16;
  const layout = useMemo(
    () =>
      sampleLineLayout(
        source,
        Math.max(1, width - left - 16),
        Math.max(1, height - top - 32),
        xDomain,
      ),
    [source, width, height, left, xDomain[0], xDomain[1]],
  );
  const indexes = useMemo(
    () => new Map(source.series.map((item) => [item.id, item.segments.flat()])),
    [source],
  );
  const seriesById = useMemo(() => new Map(series.map((item) => [item.id, item])), [series]);
  const key = (point: LinePoint) => JSON.stringify([point.seriesId, point.value.x]);
  const originals = useMemo(
    () =>
      new Map(
        source.series.flatMap((item) =>
          item.segments.flat().map((point) => [key(point), point] as const),
        ),
      ),
    [source],
  );
  const points = useMemo(
    () =>
      layout.series
        .filter((item) => visible.includes(item.id))
        .flatMap((item) => item.segments.flat())
        .filter((point) => point.value.x >= xDomain[0] && point.value.x <= xDomain[1]),
    [layout, visible, xDomain[0], xDomain[1]],
  );
  const navigation = useMemo(
    () =>
      source.series
        .filter((item) => visible.includes(item.id))
        .flatMap((item) => item.segments.flat())
        .filter((point) => point.value.x >= xDomain[0] && point.value.x <= xDomain[1])
        .map((point) => ({ value: key(point) })),
    [source, visible, xDomain[0], xDomain[1]],
  );

  function project(identity: string | undefined) {
    const original = identity ? originals.get(identity) : undefined;
    return original &&
      visible.includes(original.seriesId) &&
      original.value.x >= xDomain[0] &&
      original.value.x <= xDomain[1]
      ? sampleLineLayout(
          { ...source, series: [{ id: original.seriesId, label: '', segments: [[original]] }] },
          layout.width,
          layout.height,
          xDomain,
        ).series[0].segments[0]?.[0]
      : undefined;
  }
  function closestPoint(px: number, py: number) {
    const t = px / layout.width;
    const x = xDomain[0] * (1 - t) + xDomain[1] * t;
    const candidates = visible.flatMap((id) => {
      const candidate = getLinePointAtX(indexes.get(id) ?? [], x);
      return candidate && candidate.value.x >= xDomain[0] && candidate.value.x <= xDomain[1]
        ? [{ id, label: '', segments: [[candidate]] }]
        : [];
    });
    return getClosestLinePoint(
      sampleLineLayout({ ...source, series: candidates }, layout.width, layout.height, xDomain),
      px,
      py,
    );
  }
  return { axes, left, top, layout, seriesById, key, points, navigation, project, closestPoint };
}
