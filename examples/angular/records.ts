import {
  DnForm,
  DnFormField,
  DnFormView,
  DnFilterBar,
  DnTable,
  DnDataGrid,
  DnCrudView,
  DnTableHead,
  DnTableBody,
  DnTableRow,
  DnTableHeaderCell,
  DnTableCell,
} from '@dreadnought/ui/angular';
import { workspace as data, saveProject } from '../queue/records';
import { Component } from '@angular/core';
@Component({
  selector: 'main',
  imports: [
    DnForm,
    DnFormField,
    DnFormView,
    DnFilterBar,
    DnTable,
    DnDataGrid,
    DnCrudView,
    DnTableHead,
    DnTableBody,
    DnTableRow,
    DnTableHeaderCell,
    DnTableCell,
  ],
  template: `<article class="access">
    <h1>Проекты команды</h1>
    <h2>Управление проектами</h2>
    <dn-crud-view
      label="Проекты"
      selectable
      [columns]="data.columns"
      [rows]="rows"
      [filters]="data.filters"
      [pageSize]="4"
      [save]="saveProject"
      (rowsChange)="rows = $event"
    />
    <div class="accessFields">
      <section>
        <h2>Заявка на проект</h2>
        <dn-form-view [fields]="data.fields" (submitted)="draft = $event.project" /><output>{{
          draft
        }}</output>
      </section>
      <section>
        <h2>Контакт команды</h2>
        <dn-form (submitted)="contact = $event.owner"
          ><dn-form-field [field]="data.owner" /></dn-form
        ><output>{{ contact }}</output>
      </section>
    </div>
    <h2>Реестр</h2>
    <dn-data-grid
      label="Проекты"
      selectable
      [columns]="data.columns"
      [rows]="rows"
      [filters]="data.filters"
      [pageSize]="4"
    />
    <h2>Сводка</h2>
    <dn-filter-bar [filters]="data.filters" (valueChange)="filter = $event" />
    <dn-table label="Сводка"
      ><thead dnTableHead>
        <tr dnTableRow>
          <th dnTableHeaderCell>Статус</th>
          <th dnTableHeaderCell>Проектов</th>
        </tr>
      </thead>
      <tbody dnTableBody>
        <tr dnTableRow>
          <td dnTableCell>{{ filter.filters['stage'] || 'Все' }}</td>
          <td dnTableCell>{{ total }}</td>
        </tr>
      </tbody></dn-table
    >
  </article>`,
})
export class Records {
  data = data;
  saveProject = saveProject;
  rows: Record<string, string | number>[] = data.rows;
  draft = '';
  contact = '';
  filter: { query: string; filters: Readonly<Record<string, string>> } = { query: '', filters: {} };
  get total() {
    const { rows, filter } = this;
    return rows.filter(
      (r) =>
        (!filter.filters['stage'] || r.stage === filter.filters['stage']) &&
        String(r.project).toLowerCase().includes(filter.query.toLowerCase()),
    ).length;
  }
}
