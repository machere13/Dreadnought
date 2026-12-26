import { Component } from '@angular/core';
import {
  DnAvatar,
  DnAvatarGroup,
  DnBadge,
  DnMark,
  DnStatistic,
  DnList,
  DnTimeline,
  DnDescriptions,
  DnCodeBlock,
  DnButton,
} from '@dreadnought/ui/angular';
import { report } from '../queue/report';
@Component({
  selector: 'main',
  imports: [
    DnAvatar,
    DnAvatarGroup,
    DnBadge,
    DnMark,
    DnStatistic,
    DnList,
    DnTimeline,
    DnDescriptions,
    DnCodeBlock,
    DnButton,
  ],
  template: `<article class="release">
    <header>
      <h1>Релиз 1.4</h1>
      <dn-avatar-group [items]="data.team" />
    </header>
    <div class="releaseGrid">
      <section>
        <h2>Пакет</h2>
        <dn-descriptions [items]="data.details" bordered />
        <h2>Проверки <dn-badge [count]="tasks.length" showZero /></h2>
        <ng-template #task let-row><dn-mark [text]="row.label" query="Проверить" /></ng-template>
        <ng-template #actions let-row
          ><button dnButton type="button" (click)="finish(row.id)">Готово</button></ng-template
        >
        <dn-list
          [items]="tasks"
          label="Проверки"
          [itemTemplate]="task"
          [actionsTemplate]="actions"
          emptyText="Всё проверено"
        />
      </section>
      <section>
        <h2>Сборка</h2>
        <dn-statistic label="Время сборки" [value]="86" unit="с" [change]="data.delta" />
        <dn-timeline label="История" [items]="data.events" reverse />
        <div class="releaseOwner">
          <dn-badge overlay [count]="3"
            ><dn-avatar name="Ирина Власова" tone="mint" size="large" /></dn-badge
          >Ирина Власова
        </div>
      </section>
    </div>
    <dn-code-block language="sh" [code]="data.code" />
  </article>`,
})
export class Report {
  readonly data = report;
  tasks = report.tasks;
  finish(id: string) {
    this.tasks = this.tasks.filter((row) => row.id !== id);
  }
}
