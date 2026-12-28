import {
  Component,
  Directive,
  ChangeDetectionStrategy,
  ElementRef,
  input,
  output,
  viewChild,
  booleanAttribute,
} from '@angular/core';
import { bindField } from './fieldHost';
import {
  mountRecords,
  mountFormView,
  mountProjectedForm,
  mountFormField,
  mountFilterBar,
} from '@dreadnought/dom';
import type {
  FormValues,
  RecordField,
  FilterValue,
  GridQuery,
  DataRow,
  RowMutation,
  GridLoader,
  RecordPagination,
  RowProps,
  HeaderRowProps,
  TableChange,
  SaveRecord,
  DeleteRecord,
  LoadRecords,
  RowSelection,
  ExpandableRows,
  RecordKey,
  FormValidator,
  FormSave,
} from '@dreadnought/dom';
export type {
  FormValues,
  RecordField,
  FilterValue,
  GridQuery,
  DataRow,
  RowMutation,
  GridLoader,
  RecordPagination,
  RowProps,
  HeaderRowProps,
  TableChange,
  SaveRecord,
  DeleteRecord,
  LoadRecords,
  RowSelection,
  ExpandableRows,
  RecordKey,
  FormValidator,
  FormSave,
} from '@dreadnought/dom';
type Classes = import('@dreadnought/dom').RecordClasses;
@Directive()
export abstract class DnFormBinding {
  readonly form = input<{
    values: Readonly<Record<string, string>>;
    errors?: Readonly<Record<string, string>>;
    setValue: (key: string, value: string) => void;
    reset: () => void;
    validate?: (values: Record<string, string>) => Record<string, string>;
    save?: (values: Record<string, string>, signal: AbortSignal) => Promise<void>;
  }>();
  readonly submitLabel = input<string>();
  readonly validate = input<FormValidator>();
  readonly save = input<FormSave>();
  readonly submitted = output<FormValues>();
}
@Component({
  selector: 'dn-form-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<form #host>
    <div [class]="classes().form"><ng-content /></div>
  </form>`,
})
export class DnFormAdapter extends DnFormBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) => mountProjectedForm(root, (v) => this.submitted.emit(v)),
      () => ({
        classes: this.classes(),
        submitLabel: this.submitLabel(),
        form: this.form(),
        validate: this.validate(),
        save: this.save(),
      }),
    );
  }
}
@Directive()
export abstract class DnFormFieldBinding {
  readonly field = input.required<RecordField>();
}
@Component({
  selector: 'dn-form-field-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #host></div>`,
})
export class DnFormFieldAdapter extends DnFormFieldBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) => mountFormField(root),
      () => ({ classes: this.classes(), field: this.field() }),
    );
  }
}
@Directive()
export abstract class DnFormViewBinding {
  readonly title = input<string>();
  readonly testIds = input<boolean>();
  readonly resetOnChange = input<Record<string, readonly string[]>>();
  readonly submitAction =
    input<(values: Record<string, string | boolean>, signal: AbortSignal) => unknown>();
  readonly renderResult = input<(result: unknown) => string | number>();
  readonly submitLabel = input<string>();
  readonly validate = input<FormValidator>();
  readonly save = input<FormSave>();
  readonly fields = input.required<readonly RecordField[]>();
  readonly submitted = output<FormValues>();
}
@Component({
  selector: 'dn-form-view-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #host></div>`,
})
export class DnFormViewAdapter extends DnFormViewBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) => mountFormView(root, (v) => this.submitted.emit(v)),
      () => ({
        classes: this.classes(),
        submitLabel: this.submitLabel(),
        validate: this.validate(),
        save: this.save(),
        title: this.title(),
        testIds: this.testIds(),
        resetOnChange: this.resetOnChange(),
        submitAction: this.submitAction(),
        renderResult: this.renderResult(),
        fields: this.fields(),
      }),
    );
  }
}
@Directive()
export abstract class DnFilterBarBinding {
  readonly renderAction = input<(button: HTMLButtonElement) => Node>();
  readonly renderFilter =
    input<
      (
        field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
        filter: RecordField,
      ) => Node
    >();
  readonly renderSearch = input<(field: HTMLInputElement) => Node>();
  readonly disabled = input<boolean>();
  readonly defaultValue = input<FilterValue>();
  readonly placeholder = input<string>();
  readonly searchLabel = input<string>();
  readonly resetLabel = input<string>();
  readonly filters = input<readonly RecordField[]>();
  readonly value = input<FilterValue>();
  readonly valueChange = output<FilterValue>();
}
@Component({
  selector: 'dn-filter-bar-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #host></div>`,
})
export class DnFilterBarAdapter extends DnFilterBarBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) => mountFilterBar(root, (v) => this.valueChange.emit(v)),
      () => ({
        classes: this.classes(),
        disabled: this.disabled(),
        defaultValue: this.defaultValue(),
        placeholder: this.placeholder(),
        searchLabel: this.searchLabel(),
        resetLabel: this.resetLabel(),
        renderAction: this.renderAction(),
        renderFilter: this.renderFilter(),
        renderSearch: this.renderSearch(),
        filters: this.filters(),
        value: this.value(),
      }),
    );
  }
}
@Directive()
export abstract class DnRecordOptions {
  readonly slotProps = input<Partial<Record<string, { className?: string; title?: string }>>>();
  readonly dataSource = input<readonly DataRow[]>();
  readonly scroll = input<{ x?: number | string; y?: number | string }>();
  readonly sticky = input<boolean | { offsetHeader?: number }>();
  readonly processing = input<'local' | 'manual'>();
  readonly pagination = input<false | RecordPagination>();
  readonly rowProps = input<RowProps>();
  readonly headerRowProps = input<HeaderRowProps>();
  readonly tableChange = input<TableChange>();
  readonly rowSelection = input<RowSelection>();
  readonly expandable = input<ExpandableRows>();
  readonly size = input<'default' | 'middle' | 'small'>();
  readonly bordered = input(false, { transform: booleanAttribute });
  readonly rowHoverable = input(true, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly locale = input<{ emptyText?: string }>();
  readonly summary = input<(rows: readonly DataRow[]) => string | number>();
}
@Directive()
export abstract class DnTableBinding extends DnRecordOptions {
  readonly rowKey = input<string | ((row: DataRow) => RecordKey)>();
  readonly label = input.required<string>();
  readonly columns = input<readonly RecordField[]>();
  readonly rows = input<readonly DataRow[]>();
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly pageSize = input(10);

  readonly queryChange = output<GridQuery>();
  readonly selectionChange = output<(string | number)[]>();
}
@Component({
  selector: 'dn-table-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #host></div>
    @if (!columns()) {
      <div [class]="classes().scroll">
        <table [class]="classes().table" [attr.aria-label]="label()">
          <ng-content />
        </table>
      </div>
    }`,
})
export class DnTableAdapter extends DnTableBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountRecords(
          root,
          {
            queryChange: (v) => this.queryChange.emit(v),
            selectionChange: (v) => this.selectionChange.emit(v),
          },
          'Table',
        ),
      () => ({
        classes: this.classes(),
        label: this.label(),
        columns: this.columns(),
        rows: this.rows(),
        selectable: this.selectable(),
        pageSize: this.pageSize(),
        rowSelection: this.rowSelection(),
        expandable: this.expandable(),
        size: this.size(),
        bordered: this.bordered(),
        rowHoverable: this.rowHoverable(),
        loading: this.loading(),
        locale: this.locale(),
        dataSource: this.dataSource(),
        scroll: this.scroll(),
        slotProps: this.slotProps(),
        sticky: this.sticky(),
        processing: this.processing(),
        pagination: this.pagination(),
        rowProps: this.rowProps(),
        headerRowProps: this.headerRowProps(),
        tableChange: this.tableChange(),
        summary: this.summary(),
        rowKey: this.rowKey(),
      }),
    );
  }
}
@Directive()
export abstract class DnDataGridBinding extends DnRecordOptions {
  readonly filterBar = input<{
    placeholder?: string;
    searchLabel?: string;
    resetLabel?: string;
    disabled?: boolean;
    filters?: readonly RecordField[];
  }>();
  readonly actions =
    input<(context: { refresh: () => void; selectedKeys: readonly RecordKey[] }) => Node>();
  readonly renderTable = input<(table: HTMLTableElement) => Node>();
  readonly renderFilters = input<(panel: HTMLElement) => Node>();
  readonly searchBy = input<readonly string[] | ((row: DataRow) => string)>();
  readonly rowKey = input<string | ((row: DataRow) => RecordKey)>();
  readonly label = input.required<string>();
  readonly columns = input.required<readonly RecordField[]>();
  readonly rows = input<readonly DataRow[]>();
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly pageSize = input(10);

  readonly filters = input<readonly RecordField[]>();
  readonly load = input<GridLoader>();
  readonly queryChange = output<GridQuery>();
  readonly selectionChange = output<(string | number)[]>();
}
@Component({
  selector: 'dn-data-grid-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #host></div>`,
})
export class DnDataGridAdapter extends DnDataGridBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountRecords(
          root,
          {
            queryChange: (v) => this.queryChange.emit(v),
            selectionChange: (v) => this.selectionChange.emit(v),
          },
          'DataGrid',
        ),
      () => ({
        classes: this.classes(),
        label: this.label(),
        searchBy: this.searchBy(),
        columns: this.columns(),
        rows: this.rows(),
        selectable: this.selectable(),
        pageSize: this.pageSize(),
        rowSelection: this.rowSelection(),
        expandable: this.expandable(),
        size: this.size(),
        bordered: this.bordered(),
        rowHoverable: this.rowHoverable(),
        loading: this.loading(),
        locale: this.locale(),
        dataSource: this.dataSource(),
        scroll: this.scroll(),
        slotProps: this.slotProps(),
        sticky: this.sticky(),
        processing: this.processing(),
        pagination: this.pagination(),
        rowProps: this.rowProps(),
        headerRowProps: this.headerRowProps(),
        tableChange: this.tableChange(),
        summary: this.summary(),
        rowKey: this.rowKey(),
        filters: this.filters(),
        load: this.load(),
        filterBar: this.filterBar(),
        actions: this.actions(),
        renderTable: this.renderTable(),
        renderFilters: this.renderFilters(),
      }),
    );
  }
}
@Directive()
export abstract class DnCrudViewBinding extends DnRecordOptions {
  readonly renderDialog = input<(dialog: HTMLDialogElement, close: () => void) => void>();
  readonly renderGrid = input<(table: HTMLTableElement) => Node>();
  readonly renderFields = input<(form: HTMLElement) => Node>();
  readonly controls = input<{
    Button?: (button: HTMLButtonElement) => void;
    RowButton?: (button: HTMLButtonElement) => void;
    DeleteAction?: (button: HTMLButtonElement) => void;
    CancelButton?: (button: HTMLButtonElement) => void;
  }>();
  readonly grid = input<{
    filterBar?: {
      placeholder?: string;
      searchLabel?: string;
      resetLabel?: string;
      disabled?: boolean;
    };
    filters?: readonly RecordField[];
    searchBy?: readonly string[];
    pagination?: false | RecordPagination;
    scroll?: { x?: number | string; y?: number | string };
  }>();
  readonly actions =
    input<
      (context: {
        refresh: () => void;
        selectedKeys: readonly RecordKey[];
        create: () => void;
      }) => Node
    >();
  readonly headingLevel = input<2 | 3>();
  readonly title = input<string>();
  readonly fields = input<readonly RecordField[]>();
  readonly defaultRows = input<readonly DataRow[]>();
  readonly getLabel = input<(row: DataRow) => string>();
  readonly saveRecord = input<SaveRecord>();
  readonly deleteRecord = input<DeleteRecord>();
  readonly load = input<LoadRecords>();
  readonly rowKey = input<string>();
  readonly label = input.required<string>();
  readonly columns = input.required<readonly RecordField[]>();
  readonly rows = input<readonly DataRow[]>();
  readonly selectable = input(false, { transform: booleanAttribute });
  readonly pageSize = input(10);

  readonly filters = input<readonly RecordField[]>();
  readonly save = input<RowMutation>();
  readonly queryChange = output<GridQuery>();
  readonly selectionChange = output<(string | number)[]>();
  readonly rowsChange = output<DataRow[]>();
}
@Component({
  selector: 'dn-crud-view-adapter',
  styles: [':host{display:contents}'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<div #host></div>`,
})
export class DnCrudViewAdapter extends DnCrudViewBinding {
  readonly classes = input<Classes>({});
  private readonly host = viewChild.required<ElementRef<HTMLElement>>('host');
  constructor() {
    super();
    bindField(
      this.host,
      (root) =>
        mountRecords(
          root,
          {
            queryChange: (v) => this.queryChange.emit(v),
            selectionChange: (v) => this.selectionChange.emit(v),
            rowsChange: (v) => this.rowsChange.emit(v),
          },
          'CrudView',
        ),
      () => ({
        classes: this.classes(),
        label: this.label(),
        headingLevel: this.headingLevel(),
        title: this.title(),
        fields: this.fields(),
        columns: this.columns(),
        rows: this.rows(),
        selectable: this.selectable(),
        pageSize: this.pageSize(),
        rowSelection: this.rowSelection(),
        expandable: this.expandable(),
        size: this.size(),
        bordered: this.bordered(),
        rowHoverable: this.rowHoverable(),
        loading: this.loading(),
        locale: this.locale(),
        dataSource: this.dataSource(),
        scroll: this.scroll(),
        slotProps: this.slotProps(),
        sticky: this.sticky(),
        processing: this.processing(),
        pagination: this.pagination(),
        rowProps: this.rowProps(),
        headerRowProps: this.headerRowProps(),
        tableChange: this.tableChange(),
        summary: this.summary(),
        rowKey: this.rowKey(),
        filters: this.filters(),
        defaultRows: this.defaultRows(),
        getLabel: this.getLabel(),
        saveRecord: this.saveRecord(),
        deleteRecord: this.deleteRecord(),
        load: this.load(),
        renderDialog: this.renderDialog(),
        renderGrid: this.renderGrid(),
        renderFields: this.renderFields(),
        controls: this.controls(),
        grid: this.grid(),
        actions: this.actions(),
        save: this.save(),
      }),
    );
  }
}
@Directive({ selector: 'thead[dnTableHeadAdapter]' })
export class DnTableHeadAdapter {}
@Directive({ selector: 'tbody[dnTableBodyAdapter]' })
export class DnTableBodyAdapter {}
@Directive({ selector: 'tr[dnTableRowAdapter]' })
export class DnTableRowAdapter {}
@Directive({ selector: 'th[dnTableHeaderCellAdapter]' })
export class DnTableHeaderCellAdapter {}
@Directive({ selector: 'td[dnTableCellAdapter]' })
export class DnTableCellAdapter {}
