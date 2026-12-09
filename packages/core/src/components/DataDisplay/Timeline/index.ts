export type TimelineOptions<Item> = {
  items: readonly Item[];
  reverse?: boolean;
};

export function getTimelineItems<Item>({
  items,
  reverse = false,
}: TimelineOptions<Item>): readonly Item[] {
  return reverse ? [...items].reverse() : items;
}
