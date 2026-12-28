import { popoverPresentation } from './Overlays/Popover/index.ts';
import { buttonPresentation } from './Controls/Button/buttonPresentation.ts';
import Avatar from './DataDisplay/Avatar/Avatar.module.css';
import List from './DataDisplay/List/List.module.css';
import Timeline from './DataDisplay/Timeline/Timeline.module.css';
import Statistic from './DataDisplay/Statistic/Statistic.module.css';
import Descriptions from './DataDisplay/Descriptions/Descriptions.module.css';

export const avatarPresentation = {
  root: Avatar.root,
  group: Avatar.group,
  popup: [popoverPresentation.root, Avatar.popup].join(' '),
  more: [
    buttonPresentation.root,
    buttonPresentation.variants.secondary,
    buttonPresentation.sizes.compact,
    Avatar.more,
  ].join(' '),
} as const;
export const listPresentation = { root: List.root } as const;
export const timelinePresentation = { root: Timeline.root } as const;
export const statisticPresentation = { root: Statistic.root } as const;
export const descriptionsPresentation = { root: Descriptions.root } as const;
