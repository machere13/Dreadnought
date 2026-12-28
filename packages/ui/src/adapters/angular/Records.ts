import { Component, Directive, ChangeDetectionStrategy } from '@angular/core';
import { recordsPresentation as styles } from '@dreadnought/ui';
import { DnFormAdapter, DnFormBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-form',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnFormAdapter],
  template: `<dn-form-adapter
    [form]="form()"
    [classes]="styles"
    [submitLabel]="submitLabel()"
    [validate]="validate()"
    [save]="save()"
    (submitted)="submitted.emit($event)"
    ><ng-content
  /></dn-form-adapter>`,
})
export class DnForm extends DnFormBinding {
  protected styles = styles;
}
import { DnFormFieldAdapter, DnFormFieldBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-form-field',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnFormFieldAdapter],
  template: `<dn-form-field-adapter [classes]="styles" [field]="field()" />`,
})
export class DnFormField extends DnFormFieldBinding {
  protected styles = styles;
}
import { DnFormViewAdapter, DnFormViewBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-form-view',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnFormViewAdapter],
  template: `<dn-form-view-adapter
    [title]="title()"
    [testIds]="testIds()"
    [resetOnChange]="resetOnChange()"
    [submitAction]="submitAction()"
    [renderResult]="renderResult()"
    [classes]="styles"
    [submitLabel]="submitLabel()"
    [validate]="validate()"
    [save]="save()"
    [fields]="fields()"
    (submitted)="submitted.emit($event)"
  />`,
})
export class DnFormView extends DnFormViewBinding {
  protected styles = styles;
}
import { DnFilterBarAdapter, DnFilterBarBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-filter-bar',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnFilterBarAdapter],
  template: `<dn-filter-bar-adapter
    [renderAction]="renderAction()"
    [renderFilter]="renderFilter()"
    [renderSearch]="renderSearch()"
    [classes]="styles"
    [filters]="filters()"
    [disabled]="disabled()"
    [defaultValue]="defaultValue()"
    [placeholder]="placeholder()"
    [searchLabel]="searchLabel()"
    [resetLabel]="resetLabel()"
    [value]="value()"
    (valueChange)="valueChange.emit($event)"
  />`,
})
export class DnFilterBar extends DnFilterBarBinding {
  protected styles = styles;
}
import { DnTableAdapter, DnTableBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-table',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnTableAdapter],
  template: `<dn-table-adapter
    [classes]="styles"
    [label]="label()"
    [columns]="columns()"
    [rows]="rows()"
    [selectable]="selectable()"
    [pageSize]="pageSize()"
    [rowSelection]="rowSelection()"
    [expandable]="expandable()"
    [size]="size()"
    [bordered]="bordered()"
    [rowHoverable]="rowHoverable()"
    [loading]="loading()"
    [locale]="locale()"
    [dataSource]="dataSource()"
    [scroll]="scroll()"
    [slotProps]="slotProps()"
    [sticky]="sticky()"
    [processing]="processing()"
    [pagination]="pagination()"
    [rowProps]="rowProps()"
    [headerRowProps]="headerRowProps()"
    [tableChange]="tableChange()"
    [summary]="summary()"
    [rowKey]="rowKey()"
    (queryChange)="queryChange.emit($event)"
    (selectionChange)="selectionChange.emit($event)"
    ><ng-content
  /></dn-table-adapter>`,
})
export class DnTable extends DnTableBinding {
  protected styles = styles;
}
import { DnDataGridAdapter, DnDataGridBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-data-grid',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnDataGridAdapter],
  template: `<dn-data-grid-adapter
    [filterBar]="filterBar()"
    [actions]="actions()"
    [renderTable]="renderTable()"
    [renderFilters]="renderFilters()"
    [searchBy]="searchBy()"
    [classes]="styles"
    [label]="label()"
    [columns]="columns()"
    [rows]="rows()"
    [selectable]="selectable()"
    [pageSize]="pageSize()"
    [rowSelection]="rowSelection()"
    [expandable]="expandable()"
    [size]="size()"
    [bordered]="bordered()"
    [rowHoverable]="rowHoverable()"
    [loading]="loading()"
    [locale]="locale()"
    [dataSource]="dataSource()"
    [scroll]="scroll()"
    [slotProps]="slotProps()"
    [sticky]="sticky()"
    [processing]="processing()"
    [pagination]="pagination()"
    [rowProps]="rowProps()"
    [headerRowProps]="headerRowProps()"
    [tableChange]="tableChange()"
    [summary]="summary()"
    [rowKey]="rowKey()"
    [filters]="filters()"
    [load]="load()"
    (queryChange)="queryChange.emit($event)"
    (selectionChange)="selectionChange.emit($event)"
  />`,
})
export class DnDataGrid extends DnDataGridBinding {
  protected styles = styles;
}
import { DnCrudViewAdapter, DnCrudViewBinding } from '@dreadnought/angular/unstyled';
@Component({
  selector: 'dn-crud-view',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DnCrudViewAdapter],
  template: `<dn-crud-view-adapter
    [renderDialog]="renderDialog()"
    [renderGrid]="renderGrid()"
    [renderFields]="renderFields()"
    [controls]="controls()"
    [grid]="grid()"
    [actions]="actions()"
    [headingLevel]="headingLevel()"
    [title]="title()"
    [fields]="fields()"
    [defaultRows]="defaultRows()"
    [getLabel]="getLabel()"
    [saveRecord]="saveRecord()"
    [deleteRecord]="deleteRecord()"
    [load]="load()"
    [classes]="styles"
    [label]="label()"
    [columns]="columns()"
    [rows]="rows()"
    [selectable]="selectable()"
    [pageSize]="pageSize()"
    [rowSelection]="rowSelection()"
    [expandable]="expandable()"
    [size]="size()"
    [bordered]="bordered()"
    [rowHoverable]="rowHoverable()"
    [loading]="loading()"
    [locale]="locale()"
    [dataSource]="dataSource()"
    [scroll]="scroll()"
    [slotProps]="slotProps()"
    [sticky]="sticky()"
    [processing]="processing()"
    [pagination]="pagination()"
    [rowProps]="rowProps()"
    [headerRowProps]="headerRowProps()"
    [tableChange]="tableChange()"
    [summary]="summary()"
    [rowKey]="rowKey()"
    [filters]="filters()"
    [save]="save()"
    (queryChange)="queryChange.emit($event)"
    (selectionChange)="selectionChange.emit($event)"
    (rowsChange)="rowsChange.emit($event)"
  />`,
})
export class DnCrudView extends DnCrudViewBinding {
  protected styles = styles;
}
import { DnTableHeadAdapter } from '@dreadnought/angular/unstyled';
@Directive({ selector: 'thead[dnTableHead]', hostDirectives: [{ directive: DnTableHeadAdapter }] })
export class DnTableHead {}
import { DnTableBodyAdapter } from '@dreadnought/angular/unstyled';
@Directive({ selector: 'tbody[dnTableBody]', hostDirectives: [{ directive: DnTableBodyAdapter }] })
export class DnTableBody {}
import { DnTableRowAdapter } from '@dreadnought/angular/unstyled';
@Directive({ selector: 'tr[dnTableRow]', hostDirectives: [{ directive: DnTableRowAdapter }] })
export class DnTableRow {}
import { DnTableHeaderCellAdapter } from '@dreadnought/angular/unstyled';
@Directive({
  selector: 'th[dnTableHeaderCell]',
  hostDirectives: [{ directive: DnTableHeaderCellAdapter }],
  host: { '[class]': 'styleClass' },
})
export class DnTableHeaderCell {
  protected styleClass = styles.headerCell;
}
import { DnTableCellAdapter } from '@dreadnought/angular/unstyled';
@Directive({
  selector: 'td[dnTableCell]',
  hostDirectives: [{ directive: DnTableCellAdapter }],
  host: { '[class]': 'styleClass' },
})
export class DnTableCell {
  protected styleClass = styles.cell;
}
