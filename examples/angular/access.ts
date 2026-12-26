import { Component } from '@angular/core';
import { DnTreeSelect, DnCascader, DnTransfer } from '@dreadnought/ui/angular';
import { access } from '../queue/access';
@Component({
  selector: 'main',
  imports: [DnTreeSelect, DnCascader, DnTransfer],
  template: `<article class="access">
    <h1>Доступ к проекту</h1>
    <div class="accessFields">
      <div>
        <h2>Проект</h2>
        <dn-cascader
          label="Проект"
          placeholder="Выберите проект"
          [options]="data.projects"
          [(value)]="project"
        />
      </div>
      <div>
        <h2>Разделы</h2>
        <dn-tree-select
          label="Разделы"
          placeholder="Выберите разделы"
          multiple
          [items]="data.sections"
          [(value)]="sections"
        />
      </div>
    </div>
    <h2>Участники</h2>
    <dn-transfer
      label="Участники"
      sourceTitle="Команда"
      targetTitle="Есть доступ"
      [items]="data.people"
      [(value)]="people"
    />
  </article>`,
})
export class Access {
  readonly data = access;
  project: string[] = [];
  sections: string[] = [];
  people = ['mark', 'rita'];
}
