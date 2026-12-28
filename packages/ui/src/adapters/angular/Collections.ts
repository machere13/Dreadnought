import { Component, ChangeDetectionStrategy } from '@angular/core';
import {
  listPresentation,
  descriptionsPresentation,
  timelinePresentation,
  statisticPresentation,
} from '@dreadnought/ui';
import { DnListBinding, DnListAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-list',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnListAdapter],
  template: `<dn-list-adapter
    [size]="size()"
    [getKey]="getKey()"
    [getGroup]="getGroup()"
    [descriptionTemplate]="descriptionTemplate()"
    [loadingTemplate]="loadingTemplate()"
    [emptyTemplate]="emptyTemplate()"
    [classes]="styles"
    [items]="items()"
    [loading]="loading()"
    [label]="label()"
    [bordered]="bordered()"
    [compact]="compact()"
    [emptyText]="emptyText()"
    [loadingText]="loadingText()"
    [itemTemplate]="itemTemplate()"
    [actionsTemplate]="actionsTemplate()"
  ></dn-list-adapter>`,
})
export class DnList extends DnListBinding {
  protected readonly styles = listPresentation;
}
import { DnDescriptionsBinding, DnDescriptionsAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-descriptions',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnDescriptionsAdapter],
  template: `<dn-descriptions-adapter
    [classes]="styles"
    [items]="items()"
    [columns]="columns()"
    [bordered]="bordered()"
    [label]="label()"
    [layout]="layout()"
    [emptyText]="emptyText()"
  ></dn-descriptions-adapter>`,
})
export class DnDescriptions extends DnDescriptionsBinding {
  protected readonly styles = descriptionsPresentation;
}
import { DnTimelineBinding, DnTimelineAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-timeline',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTimelineAdapter],
  template: `<dn-timeline-adapter
    [classes]="styles"
    [items]="items()"
    [reverse]="reverse()"
    [label]="label()"
  ></dn-timeline-adapter>`,
})
export class DnTimeline extends DnTimelineBinding {
  protected readonly styles = timelinePresentation;
}
import { DnStatisticBinding, DnStatisticAdapter } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-statistic',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnStatisticAdapter],
  template: `<dn-statistic-adapter
    [labelTemplate]="labelTemplate()"
    [unitTemplate]="unitTemplate()"
    [emptyTemplate]="emptyTemplate()"
    [changeLabelTemplate]="changeLabelTemplate()"
    [variant]="variant()"
    [classes]="styles"
    [label]="label()"
    [value]="value()"
    [unit]="unit()"
    [locale]="locale()"
    [change]="change()"
    [formatOptions]="formatOptions()"
    [emptyText]="emptyText()"
    [outlined]="outlined()"
  ></dn-statistic-adapter>`,
})
export class DnStatistic extends DnStatisticBinding {
  protected readonly styles = statisticPresentation;
}
