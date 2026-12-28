import { Component } from '@angular/core';
import {
  DnLayout,
  DnSplitter,
  DnToolbar,
  DnCard,
  DnBreadcrumb,
  DnAccordion,
  DnTabs,
  DnSteps,
  DnTree,
} from '@dreadnought/ui/angular';
import { workspace } from '../queue/workspace';
@Component({
  selector: 'main',
  imports: [
    DnLayout,
    DnSplitter,
    DnToolbar,
    DnCard,
    DnBreadcrumb,
    DnAccordion,
    DnTabs,
    DnSteps,
    DnTree,
  ],
  template: `
    <dn-layout sidebar>
      <div dnHeader><dn-breadcrumb label="Навигация" [items]="data.path" /></div>
      <div dnSidebar>
        <dn-tree selectable
          label="Разделы"
          [items]="data.files"
          (valueChange)="file = data.labels[$event] ?? $event"
        />
      </div>
      <div style="display:grid;gap:20px;grid-template-columns:minmax(0,1fr)">
        <dn-toolbar label="Проект" [items]="data.actions" (activate)="run($event)" />
        <dn-steps
          label="Этапы"
          [items]="data.stages"
          [current]="step"
          (currentChange)="step = $event"
        />
        <dn-card title="Публикация"
          ><div dnExtra>{{ step }} / 3</div>
          <dn-tabs label="Материалы" [items]="data.tabs" />
          <div dnFooter>
            <span role="status">{{ status }}</span>
          </div>
        </dn-card>
        <dn-splitter label="Ширина списка" [minFirst]="150" [minSecond]="58" [defaultSize]="200">
          <div dnFirst>
            <dn-tree selectable
              label="Файлы"
              [items]="data.files"
              checkable
              (valueChange)="file = data.labels[$event] ?? $event"
            />
          </div>
          {{ file }}
        </dn-splitter>
        <dn-accordion multiple [items]="data.details" />
      </div>
      <div dnFooter>Выбрано — {{ file }}</div>
    </dn-layout>
  `,
})
export class Workspace {
  readonly data = workspace;
  step = 2;
  status = 'Черновик';
  file = 'Обзор';
  run(value: string) {
    this.status = value === 'save' ? 'Сохранено' : 'Экспорт запрошен';
  }
}
