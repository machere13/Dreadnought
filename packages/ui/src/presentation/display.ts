import Avatar from './DataDisplay/Avatar/Avatar.module.css';
import List from './DataDisplay/List/List.module.css';
import Timeline from './DataDisplay/Timeline/Timeline.module.css';
import Statistic from './DataDisplay/Statistic/Statistic.module.css';
import Descriptions from './DataDisplay/Descriptions/Descriptions.module.css';

export const avatarPresentation = {
  root: Avatar.root,
  group: Avatar.group,
  more: Avatar.more,
} as const;
export const listPresentation = { root: List.root } as const;
export const timelinePresentation = { root: Timeline.root } as const;
export const statisticPresentation = { root: Statistic.root } as const;
export const descriptionsPresentation = { root: Descriptions.root } as const;
