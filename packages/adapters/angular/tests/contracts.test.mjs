import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { JSDOM } from 'jsdom';
import '@angular/compiler';
import { Component, provideZonelessChangeDetection, signal } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { TestBed } from '@angular/core/testing';
import { BrowserTestingModule, platformBrowserTesting } from '@angular/platform-browser/testing';
import { createPagination, createToastQueue } from '@dreadnought/angular/logic';
import {
  DnCommandPaletteAdapter,
  DnModalAdapter,
  DnDrawerAdapter,
  DnCodeBlockAdapter,
  DnAvatarAdapter,
  DnBadgeAdapter,
  DnMarkAdapter,
  DnListAdapter,
  DnDescriptionsAdapter,
  DnTimelineAdapter,
  DnStatisticAdapter,
  DnTreeSelectAdapter,
  DnCascaderAdapter,
  DnBarChartAdapter,
  DnHistogramAdapter,
  DnLineChartAdapter,
  DnScatterChartAdapter,
  DnPieChartAdapter,
  DnRadarChartAdapter,
  DnHeatmapAdapter,
  DnBoxPlotAdapter,
  DnCandlestickChartAdapter,
  DnWaterfallChartAdapter,
  DnFunnelChartAdapter,
  DnGaugeAdapter,
  DnSankeyAdapter,
  DnTreemapAdapter,
  DnFormAdapter,
  DnFormFieldAdapter,
  DnFormViewAdapter,
  DnDataGridAdapter,
  DnFilterBarAdapter,
  DnCrudViewAdapter,
  DnTableAdapter,
  DnDatePickerAdapter,
  DnTimePickerAdapter,
  DnUploadAdapter,
  DnMarkdownPreviewAdapter,
  DnMarkdownEditorAdapter,
  DnTransferAdapter,
  DnCardAdapter,
  DnSplitterAdapter,
  DnToolbarAdapter,
  DnSliderAdapter,
  DnTabsAdapter,
  DnAccordionAdapter,
  DnTreeAdapter,
  DnTooltipAdapter,
  DnPopoverAdapter,
  DnMenuAdapter,
  DnDropdownAdapter,
  DnPopconfirmAdapter,
  DnIconAdapter,
  DnLoaderAdapter,
  DnCheckboxGroupAdapter,
  DnRadioGroupAdapter,
  DnEmptyAdapter,
  DnSkeletonAdapter,
  DnProgressAdapter,
  DnAlertAdapter,
  DnToastAdapter,
  DnToastViewportAdapter,
  DnCheckboxAdapter,
  DnRadioAdapter,
  DnSelectAdapter,
  DnInputAdapter,
  DnTextAreaAdapter,
  DnButtonAdapter,
  DnPaginationAdapter,
  DnSwitchAdapter,
} from '@dreadnought/angular/unstyled';
import { DnSwitchValueAccessor } from '@dreadnought/angular/forms';

const cases = JSON.parse(
  readFileSync(new URL('../../../../docs/adapters/pagination.json', import.meta.url)),
);

test('pagination conforms to the shared adapter fixtures', () => {
  for (const { input, expected, error } of cases) {
    const model = createPagination(() => input, assert.fail);
    if (error) {
      assert.throws(() => model.state(), { name: error });
      continue;
    }
    for (const [key, value] of Object.entries(expected)) {
      assert.equal(model.state()[key], value ?? undefined);
    }
  }
});

test('local pagination clamps on filtering and controlled changes remain requests', () => {
  const options = signal({ total: 37, defaultCurrent: 4 });
  const events = [];
  const model = createPagination(options, (event) => events.push(event));
  assert.equal(model.state().current, 4);
  options.set({ total: 8 });
  assert.equal(model.state().current, 1);
  options.set({ total: 37 });
  assert.equal(model.state().current, 1);
  model.changePage(3);
  model.changePage(3);
  model.changePageSize(20);
  assert.equal(model.state().current, 1);
  options.set({ total: 37, current: 2, pageSize: 10 });
  model.changePage(3);
  assert.equal(model.state().current, 2);
  assert.deepEqual(events, [
    { current: 3, pageSize: 10 },
    { current: 1, pageSize: 20 },
    { current: 3, pageSize: 10 },
  ]);
});

const { window } = new JSDOM('<!doctype html><body></body>');
globalThis.window = window;
globalThis.document = window.document;
globalThis.Node = window.Node;
TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());

function mount(t, component) {
  TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  t.after(() => TestBed.resetTestingModule());
  return TestBed.createComponent(component);
}

test('button preserves native actions and removes blocked link destinations', (t) => {
  class Host {
    count = 0;
  }
  Component({
    imports: [DnButtonAdapter],
    template: `
      <button dnButtonAdapter iconPosition="end" (dnActivate)="count = count + 1">Save</button>
      <button dnButtonAdapter loading (click)="count = count + 1">Wait</button>
      <a dnButtonAdapter href="/docs" loading (click)="count = count + 1" (dnActivate)="count = count + 1">Docs</a>
    `,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  const button = fixture.nativeElement.querySelector('button');
  const link = fixture.nativeElement.querySelector('a');
  assert.equal(button.type, 'button');
  assert.equal(button.dataset.iconPosition, 'end');
  assert.equal(link.getAttribute('href'), null);
  assert.equal(link.getAttribute('aria-busy'), 'true');
  button.click();
  link.click();
  fixture.nativeElement.querySelector('button[data-loading]').click();
  assert.equal(fixture.componentInstance.count, 1);
});

test('form control writes silently, tracks user input, touch, reset and disabled state', (t) => {
  class Host {
    control = new FormControl(true);
  }
  Component({
    imports: [ReactiveFormsModule, DnSwitchAdapter, DnSwitchValueAccessor],
    template: '<dn-switch-adapter [formControl]="control">Alerts</dn-switch-adapter>',
  })(Host);
  const fixture = mount(t, Host);
  const { control } = fixture.componentInstance;
  const events = [];
  control.valueChanges.subscribe((value) => events.push(value));
  fixture.detectChanges();
  const input = fixture.nativeElement.querySelector('input');
  assert.equal(input.checked, true);
  input.click();
  assert.deepEqual(events, [false]);
  input.focus();
  input.blur();
  assert.equal(control.touched, true);
  control.setValue(true);
  fixture.detectChanges();
  assert.equal(input.checked, true);
  control.reset();
  control.disable();
  fixture.detectChanges();
  assert.equal(input.checked, false);
  assert.equal(input.disabled, true);
});

test('page controls respect a rejected request and emit only once per action', (t) => {
  const fixture = mount(t, DnPaginationAdapter);
  fixture.componentRef.setInput('total', 37);
  fixture.componentRef.setInput('current', 2);
  const requests = [];
  fixture.componentInstance.pageChange.subscribe((event) => requests.push(event));
  fixture.detectChanges();
  fixture.nativeElement.querySelector('[aria-label="Следующая страница"]').click();
  fixture.detectChanges();
  assert.equal(fixture.nativeElement.querySelector('[aria-current]').textContent, '2');
  assert.deepEqual(requests, [{ current: 3, pageSize: 10 }]);
});

test('switch restores controlled state and blocks loading clicks', (t) => {
  const fixture = mount(t, DnSwitchAdapter);
  const changes = [];
  fixture.componentInstance.checkedChange.subscribe((value) => changes.push(value));
  fixture.componentRef.setInput('checked', false);
  fixture.detectChanges();
  const control = fixture.nativeElement.querySelector('input');
  control.click();
  assert.equal(control.checked, false);
  fixture.componentRef.setInput('loading', true);
  fixture.detectChanges();
  control.click();
  assert.equal(control.checked, false);
  assert.deepEqual(changes, [true]);
});

test('text controls share a value and expose native state', (t) => {
  class Host {
    text = 'Start';
  }
  Component({
    imports: [DnInputAdapter, DnTextAreaAdapter],
    template: `
      <dn-input-adapter [(value)]="text" [maxLength]="30" invalid allowClear showCount />
      <dn-text-area-adapter [(value)]="text" [rows]="4" readOnly />
    `,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  const input = fixture.nativeElement.querySelector('input');
  const area = fixture.nativeElement.querySelector('textarea');
  assert.equal(input.maxLength, 30);
  assert.equal(input.getAttribute('aria-invalid'), 'true');
  assert.equal(area.rows, 4);
  assert.equal(area.readOnly, true);
  input.value = 'Changed';
  input.dispatchEvent(new window.Event('input'));
  fixture.detectChanges();
  assert.equal(area.value, 'Changed');
  area.value = 'Blocked';
  area.dispatchEvent(new window.Event('input'));
  assert.equal(fixture.componentInstance.text, 'Changed');
  assert.match(fixture.nativeElement.querySelector('[data-slot=count]').textContent, /7/);
  fixture.nativeElement.querySelector('button').click();
  fixture.detectChanges();
  assert.equal(fixture.componentInstance.text, '');
  assert.equal(document.activeElement, input);
});

test('binds native choices and skips unavailable options', (t) => {
  class Host {
    done = false;
    team = 'a';
    teams = [
      { label: 'A', value: 'a' },
      { label: 'B', value: 'b' },
      { label: 'C', value: 'c', disabled: true },
    ];
  }
  Component({
    imports: [DnCheckboxAdapter, DnRadioAdapter, DnSelectAdapter],
    template:
      '<dn-checkbox-adapter [(checked)]="done" /><dn-radio-adapter name="team" value="b" [(selected)]="team" /><dn-select-adapter [(value)]="team" [options]="teams" />',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  const [checkbox, radio] = fixture.nativeElement.querySelectorAll('input');
  checkbox.click();
  radio.click();
  fixture.detectChanges();
  assert.equal(fixture.componentInstance.done, true);
  const select = fixture.nativeElement.querySelector('select');
  assert.equal(select.value, 'b');
  select.value = 'c';
  select.dispatchEvent(new window.Event('change'));
  fixture.detectChanges();
  assert.equal(fixture.componentInstance.team, 'b');
  assert.equal(select.value, 'b');
  select.value = 'a';
  select.dispatchEvent(new window.Event('change'));
  fixture.detectChanges();
  assert.equal(radio.checked, false);
});

import { verifyIndicators } from '../../tests/indicatorContract.mjs';
test('conforms to the shared accessibility contract', async (t) => {
  class Host {
    loading = signal(true);
  }
  Component({
    imports: [DnIconAdapter, DnLoaderAdapter],
    template:
      '<dn-icon-adapter/><dn-icon-adapter label="Search"/><dn-loader-adapter [loading]="loading()" overlay showLabel><button>Save</button></dn-loader-adapter>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyIndicators(fixture.nativeElement, (value) => {
    fixture.componentInstance.loading.set(value);
    fixture.detectChanges();
  });
});

import { verifyFieldActions } from '../../tests/fieldContract.mjs';
test('steps within limits and toggles password visibility', async (t) => {
  class Host {
    step = (direction) => direction;
  }
  Component({
    imports: [DnInputAdapter],
    template:
      '<dn-input-adapter type="number" defaultValue="2" [min]="0" [max]="4" [step]="2" [renderStepButton]="step" [stepButtonLabels]="{increase:&quot;More&quot;,decrease:&quot;Less&quot;}" /><dn-input-adapter type="password" defaultValue="example" passwordToggle allowClear clearLabel="Reset" clearContent="Clear" [passwordVisibilityContent]="{show:&quot;Reveal&quot;,hide:&quot;Mask&quot;}" [passwordVisibilityLabels]="{show:&quot;Show&quot;,hide:&quot;Hide&quot;}" />',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyFieldActions(fixture.nativeElement, () => fixture.detectChanges());
});

import { verifyFeedback, verifyQueue } from '../../tests/feedbackContract.mjs';
test('supports shared groups, placeholders and notifications', async (t) => {
  class Host {
    options = [
      { label: 'Mail', value: 'mail' },
      { label: 'Chat', value: 'chat' },
    ];
    progress = 999;
    channels = [this.options[0], { ...this.options[1], disabled: true }];
  }
  Component({
    imports: [
      DnCheckboxGroupAdapter,
      DnRadioGroupAdapter,
      DnEmptyAdapter,
      DnSkeletonAdapter,
      DnProgressAdapter,
      DnAlertAdapter,
      DnToastAdapter,
      DnToastViewportAdapter,
    ],
    template: `
 <dn-checkbox-group-adapter label="Channels" [options]="channels"/>
 <dn-radio-group-adapter name="radio" [options]="options" defaultValue="mail"/>
 <dn-empty-adapter reason="no-results" announce/>
 <dn-skeleton-adapter [count]="3"/>
 <dn-progress-adapter [value]="progress" [max]="1000"/>
 <dn-alert-adapter title="Error" type="error" closable/>
 <dn-toast-viewport-adapter><dn-toast-adapter title="OK" [duration]="0"/></dn-toast-viewport-adapter>
 `,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyFeedback(
    fixture.nativeElement,
    () => fixture.detectChanges(),
    (n) => {
      fixture.componentInstance.progress = n;
      fixture.changeDetectorRef.markForCheck();
      fixture.detectChanges();
    },
  );
});

import { menuOptions, verifyOverlays } from '../../tests/overlayContract.mjs';
test('navigates enabled menu actions and retries a failed confirmation', async (t) => {
  class Host {
    items = menuOptions;
    calls = 0;
    submit = async () => {
      if (++this.calls === 1) throw Error('retry');
    };
  }
  Component({
    imports: [DnDropdownAdapter, DnPopconfirmAdapter],
    template:
      '<dn-dropdown-adapter label="Open actions" value="copy" initialFocus="first" arrow [menuProps]="{label:&quot;Choices&quot;}" [items]="items"><span dnTrigger>Open actions</span></dn-dropdown-adapter><dn-popconfirm-adapter label="Remove" title="Remove?" description="Check selection" errorMessage="Retry now" [confirmAction]="submit"/>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyOverlays(fixture.nativeElement, () => fixture.detectChanges());
  assert.equal(fixture.componentInstance.calls, 2);
});

import {
  sections,
  branches,
  verifySplit,
  verifyNavigation,
} from '../../tests/navigationContract.mjs';
test('restores tab focus, isolates accordions and propagates branch selection', async (t) => {
  class Host {
    items = signal(sections);
    sections = sections;
    branches = branches;
  }
  Component({
    imports: [DnTabsAdapter, DnAccordionAdapter, DnTreeAdapter],
    template: `
 <dn-tabs-adapter label="Sections" [items]="items()"/>
 <dn-accordion-adapter [items]="sections"/>
 <dn-accordion-adapter [items]="sections"/>
 <dn-tree-adapter label="Folders" [items]="branches" selectable checkable/>
 `,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyNavigation(
    fixture.nativeElement,
    () => fixture.detectChanges(),
    () => fixture.componentInstance.items.set(sections.slice(0, 2)),
  );
});

test('stacks panels below the minimum width and restores the resized split', async (t) => {
  class Host {}
  Component({
    imports: [DnSplitterAdapter],
    template:
      '<dn-splitter-adapter label="Size"><span dnFirst>Files</span>Preview</dn-splitter-adapter>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifySplit(fixture.nativeElement, () => fixture.detectChanges());
});

import { records, verifyDisplay } from '../../tests/displayContract.mjs';

test('preserves keyed list rows and handles display edge cases', async (t) => {
  class Host {
    records = records;
    rows = records;
    step = 0;
  }
  Component({
    imports: [
      DnAvatarAdapter,
      DnBadgeAdapter,
      DnMarkAdapter,
      DnListAdapter,
      DnDescriptionsAdapter,
      DnTimelineAdapter,
      DnStatisticAdapter,
    ],
    template: `
<dn-avatar-adapter name="Анна Орлова" src="broken.jpg"/>
<dn-badge-adapter [count]="100"/>
<div data-matches><dn-mark-adapter text="a+b A+B" query="a+b"/></div>
<div data-empty-query><dn-mark-adapter text="a+b A+B" query=""/></div>
<dn-descriptions-adapter [items]="records"/>
<dn-timeline-adapter [items]="records" reverse/>
<dn-statistic-adapter label="Value" [value]="step?0:-23"/>
<ng-template #caption><b>Total</b></ng-template>
<ng-template #unit><i>pcs</i></ng-template>
<ng-template #missing><em>Missing</em></ng-template>
<ng-template #period><small>Today</small></ng-template>
<div data-custom-stat><dn-statistic-adapter label="Value" [value]="step?null:0" [change]="{value:1}" [labelTemplate]="caption" [unitTemplate]="unit" [emptyTemplate]="missing" [changeLabelTemplate]="period"/></div>
<dn-list-adapter [items]="rows" [loading]="step===2"/>
`,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyDisplay(fixture.nativeElement, (i) => {
    fixture.componentInstance.step = i;
    fixture.componentInstance.rows = i === 1 ? [...records].reverse() : [];
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  });
});

import { people, choices, verifyPickers } from '../../tests/pickersContract.mjs';

test('keeps controlled field values when the parent rejects changes', async (t) => {
  class Host {
    choices = choices;
    people = people;
    changes = [];
  }
  Component({
    imports: [DnTreeSelectAdapter, DnCascaderAdapter, DnTransferAdapter],
    template: `
<dn-tree-select-adapter label="Pick" multiple [items]="choices" [value]="[]" (valueChange)="changes.push($event)"/>
<dn-cascader-adapter label="Pick" [options]="choices" [value]="[]" (valueChange)="changes.push($event)"/>
<dn-transfer-adapter label="Pick" [items]="people" [value]="[]" (valueChange)="changes.push($event)"/>`,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyPickers(
    fixture.nativeElement,
    () => fixture.detectChanges(),
    fixture.componentInstance.changes,
  );
});

import { demoSource, verifyCompose } from '../../tests/composeContract.mjs';
test('handles composed field interactions', async (t) => {
  class Host {
    changes = [];
    requests = [];
    source = demoSource;
    unavailable = (s) => s === '2028-03-01';
    request = (_file, signal) =>
      new Promise((resolve, reject) => this.requests.push({ resolve, reject, signal }));
  }
  Component({
    imports: [
      DnDatePickerAdapter,
      DnTimePickerAdapter,
      DnUploadAdapter,
      DnMarkdownPreviewAdapter,
      DnMarkdownEditorAdapter,
    ],
    template: `
<dn-date-picker-adapter label="Дата" range value="2028-02-29/2028-03-05" [disabledDate]="unavailable" (valueChange)="changes.push($event)"/>
<dn-time-picker-adapter label="Время" [minuteStep]="15" [disabledHours]="[11]" (valueChange)="changes.push($event)"/>
<dn-upload-adapter label="PDF" accept=".pdf" [request]="request"/>
<dn-markdown-preview-adapter [source]="source"/>
<dn-markdown-editor-adapter label="Текст" value="План" (valueChange)="changes.push($event)"/>
`,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyCompose(
    fixture.nativeElement,
    () => fixture.detectChanges(),
    fixture.componentInstance.changes,
    fixture.componentInstance.requests,
  );
  const requests = fixture.componentInstance.requests;
  fixture.destroy();
  assert.ok(requests[3].signal.aborted);
});

import { recordHarness, verifyRecords } from '../../tests/recordsContract.mjs';
test('registers live fields and ignores stale grid responses', async (t) => {
  class Host {
    h = recordHarness();
    visible = true;
    columns = [this.h.field];
  }
  Component({
    imports: [DnFormAdapter, DnFormFieldAdapter, DnFormViewAdapter, DnDataGridAdapter],
    template: `
<dn-form-adapter (submitted)="h.submitted.push($event)">@if(visible){<dn-form-field-adapter [field]="h.field"/>}</dn-form-adapter>
<dn-form-view-adapter [fields]="h.fields" [save]="h.save" (submitted)="h.submitted.push($event)"/>
<dn-data-grid-adapter label="Таблица" [columns]="columns" [pageSize]="1" selectable [load]="h.load" (selectionChange)="h.changes.push($event)"/>
`,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await verifyRecords(fixture.nativeElement, fixture.componentInstance.h, () => {
    fixture.componentInstance.visible = false;
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  });
});

import { fixtures as chartData, checkCharts } from '../../tests/chartsContract.mjs';
test('keeps chart legends, range and tabular data in sync', (t) => {
  class Host {
    data = chartData;
    changes = [];
  }
  Component({
    imports: [
      DnBarChartAdapter,
      DnHistogramAdapter,
      DnLineChartAdapter,
      DnScatterChartAdapter,
      DnPieChartAdapter,
    ],
    template: `<dn-bar-chart-adapter [label]="data[0].label" [parts]="data[0].parts" [renderParts]="data[0].renderParts" [slotProps]="data[0].slotProps" [categories]="data[0].categories" [series]="data[0].series" [domain]="data[0].domain" [pageSize]="data[0].pageSize" (visibilityChange)="changes.push($event)"/>
<dn-histogram-adapter [label]="data[1].label" [data]="data[1].data" [bins]="data[1].bins"/>
<dn-line-chart-adapter [label]="data[2].label" [series]="data[2].series" [xDomain]="data[2].xDomain" [yDomain]="data[2].yDomain" [rangeControls]="data[2].rangeControls" (rangeChange)="changes.push($event)"/>
<dn-scatter-chart-adapter [sizeLabel]="data[3].sizeLabel" [formatSize]="data[3].formatSize" [label]="data[3].label" [series]="data[3].series" [xDomain]="data[3].xDomain" [yDomain]="data[3].yDomain"/>
<dn-pie-chart-adapter [label]="data[4].label" [data]="data[4].data" [innerRadius]="data[4].innerRadius"/>`,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  checkCharts(fixture.nativeElement, fixture.componentInstance.changes);
});

import { datasets, verifyAnalysis } from '../../tests/chartAnalysisContract.mjs';
test('preserves analytic chart semantics', (t) => {
  class Host {
    data = datasets;
    changes = [];
  }
  Component({
    imports: [
      DnRadarChartAdapter,
      DnHeatmapAdapter,
      DnBoxPlotAdapter,
      DnCandlestickChartAdapter,
      DnWaterfallChartAdapter,
    ],
    template: `<dn-radar-chart-adapter [label]="data[0].label" [metrics]="data[0].metrics" [series]="data[0].series" (visibilityChange)="changes.push($event)"/>
<dn-heatmap-adapter [colorScale]="data[1].colorScale" [label]="data[1].label" [columns]="data[1].columns" [rows]="data[1].rows" [data]="data[1].data"/>
<dn-box-plot-adapter [valueLabel]="data[2].valueLabel" [label]="data[2].label" [data]="data[2].data"/>
<dn-candlestick-chart-adapter [label]="data[3].label" [data]="data[3].data"/>
<dn-waterfall-chart-adapter [label]="data[4].label" [data]="data[4].data"/>`,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  verifyAnalysis(fixture.nativeElement, fixture.componentInstance.changes);
});

import { flows, verifyFlows } from '../../tests/chartFlowContract.mjs';
test('keeps flow values, thresholds and treemap navigation in sync', (t) => {
  class Host {
    data = flows;
    changes = [];
  }
  Component({
    imports: [DnFunnelChartAdapter, DnGaugeAdapter, DnSankeyAdapter, DnTreemapAdapter],
    template: `<dn-funnel-chart-adapter [label]="data[0].label" [data]="data[0].data"/>
<dn-gauge-adapter [label]="data[1].label" [value]="data[1].value" [thresholds]="data[1].thresholds" [variant]="data[1].variant"/>
<dn-sankey-adapter [label]="data[2].label" [nodes]="data[2].nodes" [links]="data[2].links"/>
<dn-treemap-adapter [label]="data[3].label" [data]="data[3].data" [pageSize]="data[3].pageSize" (rootChange)="changes.push($event)"/>
<dn-gauge-adapter [label]="data[4].label" [value]="data[4].value" [thresholds]="data[4].thresholds" [variant]="data[4].variant"/>
<dn-gauge-adapter [label]="data[5].label" [value]="data[5].value" [thresholds]="data[5].thresholds" [variant]="data[5].variant"/>
<dn-gauge-adapter [label]="data[6].label" [value]="data[6].value" [thresholds]="data[6].thresholds" [variant]="data[6].variant"/>`,
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  verifyFlows(fixture.nativeElement, fixture.componentInstance.changes);
});

test('validates quick jumps, clamps and resets on page size changes', (t) => {
  const fixture = mount(t, DnPaginationAdapter);
  for (const [k, v] of Object.entries({
    total: 37,
    showQuickJumper: true,
    showSizeChanger: true,
    pageSizeOptions: [20, 20],
  }))
    fixture.componentRef.setInput(k, v);
  const changes = [];
  fixture.componentInstance.pageChange.subscribe((v) => changes.push(v));
  fixture.detectChanges();
  const field = fixture.nativeElement.querySelector('input');
  for (const value of ['2e1', '0', '99']) {
    field.value = value;
    field.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Enter' }));
    fixture.detectChanges();
  }
  assert.deepEqual(changes, [{ current: 4, pageSize: 10 }]);
  assert.equal(field.value, '');
  const select = fixture.nativeElement.querySelector('select');
  assert.deepEqual(
    [...select.options].map((o) => o.value),
    ['10', '20'],
  );
  select.value = '20';
  select.dispatchEvent(new window.Event('change'));
  fixture.detectChanges();
  assert.deepEqual(changes.at(-1), { current: 1, pageSize: 20 });
});

test('keeps a controlled mixed checkbox until accepted', (t) => {
  const fixture = mount(t, DnCheckboxAdapter);
  fixture.componentRef.setInput('slotProps', {
    indicator: { className: 'marker' },
    label: { title: 'Choose' },
  });
  fixture.componentRef.setInput('checked', false);
  fixture.componentRef.setInput('indeterminate', true);
  const changes = [];
  fixture.componentInstance.checkedChange.subscribe((v) => changes.push(v));
  fixture.detectChanges();
  const field = fixture.nativeElement.querySelector('input');
  assert.equal(field.indeterminate, true);
  assert.equal(field.closest('label').title, 'Choose');
  assert.equal(fixture.nativeElement.querySelector('.marker').dataset.slot, 'indicator');
  field.click();
  fixture.detectChanges();
  assert.deepEqual(changes, [true]);
  assert.equal(field.checked, false);
  assert.equal(field.indeterminate, true);
  assert.equal(field.getAttribute('aria-checked'), 'mixed');
});

import { verifySelect } from '../../tests/selectInteractions.mjs';
test('navigates and filters a multiple select', async (t) => {
  const fixture = mount(t, DnSelectAdapter);
  const actions = [];
  for (const [k, v] of Object.entries({
    multiple: true,
    showSearch: true,
    allowClear: true,
    values: [],
    name: 'team',
    tagRender: (item) => 'tagRender ' + item.label,
    optionRender: (item) => 'optionRender ' + item.label,
    maxCount: 1,
    options: [
      { label: 'Disabled', value: 'c', disabled: true },
      { label: 'Alpha', value: 'a' },
      { label: 'Beta', value: 'b' },
    ],
  }))
    fixture.componentRef.setInput(k, v);
  fixture.componentInstance.valuesChange.subscribe((v) => {
    actions.push(v);
    fixture.componentRef.setInput('values', v);
  });
  fixture.detectChanges();
  await verifySelect(fixture.nativeElement, () => fixture.detectChanges(), actions);
});

import { controlledBar, checkControlledChart } from '../../tests/chartsContract.mjs';
test('keeps controlled chart visibility until accepted', async (t) => {
  const fixture = mount(t, DnBarChartAdapter),
    changes = [];
  for (const [k, v] of Object.entries(controlledBar)) fixture.componentRef.setInput(k, v);
  fixture.componentInstance.visibilityChange.subscribe((ids) => changes.push(ids));
  fixture.detectChanges();
  await checkControlledChart(fixture.nativeElement, changes, (ids) => {
    fixture.componentRef.setInput('visibleSeries', ids);
    fixture.detectChanges();
  });
});

import {
  mockDialog,
  verifyWindowState,
  verifyDialog,
  paletteSettings,
  verifyPalette,
} from '../../tests/dialogInteractions.mjs';
for (const component of [DnModalAdapter, DnDrawerAdapter])
  test(component.name + ' respects dialog dismissal policies', async (t) => {
    const fixture = mount(t, component);
    const restore = mockDialog(fixture.nativeElement.ownerDocument);
    t.after(restore);
    const events = [];
    fixture.componentInstance.openChange.subscribe((v) => events.push(v));
    const update = (opts) => {
      for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    };
    update({
      open: true,
      title: 'Окно',
      closable: false,
      closeOnEscape: false,
      closeOnBackdrop: false,
    });
    await verifyDialog(fixture.nativeElement, events, update);
  });

test('holds palette input until the controlled query changes', async (t) => {
  const fixture = mount(t, DnCommandPaletteAdapter);
  const restore = mockDialog(fixture.nativeElement.ownerDocument);
  t.after(restore);
  const events = [];
  for (const name of ['openChange', 'queryChange', 'selectItem', 'commandSelected'])
    fixture.componentInstance[name].subscribe((v) => events.push(v));
  const update = (opts) => {
    for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
  };
  update(paletteSettings);
  await verifyPalette(fixture.nativeElement, events, update);
});

import { scenarios, verifyNavigationStates } from '../../tests/navigationStates.mjs';
for (const [name, component] of Object.entries({
  Tabs: DnTabsAdapter,
  Accordion: DnAccordionAdapter,
  Toolbar: DnToolbarAdapter,
  Tree: DnTreeAdapter,
}))
  test(name + ' respects navigation settings', async (t) => {
    const fixture = mount(t, component);
    const events = [];
    fixture.componentInstance.selectedKeysChange?.subscribe((v) => events.push(v));
    const update = (opts) => {
      for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    };
    update(scenarios[name]);
    await verifyNavigationStates(name, fixture.nativeElement, update, events);
  });

import { settings as sliderSettings, verifySlider } from '../../tests/sliderStates.mjs';
test('constrains controlled slider values, keyboard and marks', async (t) => {
  const fixture = mount(t, DnSliderAdapter),
    events = [];
  for (const name of ['valueChange', 'valuesChange'])
    fixture.componentInstance[name].subscribe((v) => events.push(v));
  const update = (opts) => {
    for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
  };
  update(sliderSettings);
  await verifySlider(fixture.nativeElement, update, events);
});

import { gridSettings, verifyRecordOptions } from '../../tests/recordStates.mjs';
for (const component of [DnTableAdapter, DnDataGridAdapter])
  test('handles controlled rows and expansion in ' + component.name, async (t) => {
    const fixture = mount(t, component),
      events = [];
    fixture.componentInstance.selectionChange.subscribe((keys) => events.push(keys));
    const update = (opts) => {
      for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    };
    update(gridSettings);
    await verifyRecordOptions(
      fixture.nativeElement,
      update,
      events,
      component === DnDataGridAdapter,
    );
  });

import { scheduleSettings, verifySchedule } from '../../tests/scheduleStates.mjs';
for (const time of [false, true])
  test(
    'respects controlled visibility and ' + (time ? 'second steps' : 'calendar locale'),
    async (t) => {
      const fixture = mount(t, time ? DnTimePickerAdapter : DnDatePickerAdapter),
        opens = [],
        values = [];
      fixture.componentInstance.openChange.subscribe((v) => opens.push(v));
      fixture.componentInstance.valueChange.subscribe((v) => values.push(v));
      const update = (opts) => {
        for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
        fixture.detectChanges();
      };
      update(scheduleSettings(time));
      await verifySchedule(fixture.nativeElement, update, time, opens, values);
    },
  );

import { windowSettings, verifyWindow } from '../../tests/selectWindow.mjs';
test('keeps a virtual selection mounted and restores the default on form reset', async (t) => {
  const fixture = mount(t, DnSelectAdapter),
    opens = [],
    values = [];
  fixture.componentInstance.openChange.subscribe((v) => opens.push(v));
  for (const event of ['valueChange', 'valuesChange'])
    fixture.componentInstance[event].subscribe((v) => values.push(v));
  const update = (opts) => {
    for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
  };
  update(windowSettings);
  await verifyWindow(fixture.nativeElement, update, opens, values);
});

import { blockSettings, verifyCopy } from '../../tests/codeBlockStates.mjs';
test('reports copied text and clipboard failures and ignores stale writes', async (t) => {
  const fixture = mount(t, DnCodeBlockAdapter),
    events = [];
  for (const name of ['copyResult', 'copied', 'copyError'])
    fixture.componentInstance[name].subscribe((e) => events.push(e));
  for (const [k, v] of Object.entries(blockSettings)) fixture.componentRef.setInput(k, v);
  fixture.detectChanges();
  await verifyCopy(
    fixture.nativeElement,
    (next) => {
      if (next !== undefined) fixture.componentRef.setInput('code', next);
      fixture.detectChanges();
    },
    events,
  );
});

import { verifySplitEvents } from '../../tests/navigationContract.mjs';
test('resizes vertically, commits or cancels drags and respects controlled RTL sizes', async (t) => {
  const fixture = mount(t, DnSplitterAdapter),
    events = [];
  fixture.componentRef.setInput('label', 'Resize');
  for (const key of ['sizeChange', 'resizeEnd'])
    fixture.componentInstance[key].subscribe((v) => events.push(v));
  fixture.detectChanges();
  await verifySplitEvents(
    fixture.nativeElement,
    (next) => {
      for (const [k, v] of Object.entries(next)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    },
    events,
  );
});

import { verifyPickerOpen, popupOptions } from '../../tests/pickersContract.mjs';
for (const tree of [true, false])
  test(
    'respects parent ownership of ' + (tree ? 'TreeSelect' : 'Cascader') + ' popup',
    async (t) => {
      const fixture = mount(t, tree ? DnTreeSelectAdapter : DnCascaderAdapter),
        events = [];
      fixture.componentInstance.openChange.subscribe((v) => events.push(v));
      if (tree) fixture.componentInstance.expandedKeysChange.subscribe((v) => events.push(v));
      const update = (opts) => {
        for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
        fixture.detectChanges();
      };
      update(popupOptions(tree));
      await verifyPickerOpen(fixture.nativeElement, tree, update, events);
    },
  );

import { editorSettings, verifyEditor } from '../../tests/composeContract.mjs';
test('preserves bounded history across live and controlled preview changes', async (t) => {
  const fixture = mount(t, DnMarkdownEditorAdapter),
    events = [];
  for (const key of ['previewChange', 'valueChange'])
    fixture.componentInstance[key].subscribe((v) => events.push(v));
  const update = (opts) => {
    for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
  };
  update(editorSettings);
  await verifyEditor(fixture.nativeElement, update, events);
});

import {
  verifyMenuAction,
  verifyNestedActions,
  nestedActions,
} from '../../tests/overlayContract.mjs';
test('opens dropdown at either edge and resets nested actions after selection', async (t) => {
  const fixture = mount(t, DnDropdownAdapter),
    events = [];
  fixture.componentInstance.selectItem.subscribe((value) => events.push(value));
  fixture.componentRef.setInput('label', 'Actions');
  fixture.componentRef.setInput('items', nestedActions);
  fixture.detectChanges();
  await verifyNestedActions(fixture.nativeElement, () => fixture.detectChanges(), events);
});
for (const dropdown of [false, true])
  test('reports the selected key for ' + (dropdown ? 'Dropdown' : 'Menu'), async (t) => {
    const fixture = mount(t, dropdown ? DnDropdownAdapter : DnMenuAdapter),
      events = [];
    fixture.componentInstance.selectItem.subscribe((value) => events.push(value));
    for (const [k, v] of Object.entries({ label: 'Actions', value: 'copy', items: menuOptions }))
      fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
    await verifyMenuAction(fixture.nativeElement, dropdown, () => fixture.detectChanges(), events);
  });

import { verifyControlledPopup, verifyTooltip } from '../../tests/overlayContract.mjs';
for (const kind of ['Tooltip', 'Popover', 'Dropdown'])
  test('supports controlled visibility of ' + kind, async (t) => {
    const fixture = mount(
        t,
        { Tooltip: DnTooltipAdapter, Popover: DnPopoverAdapter, Dropdown: DnDropdownAdapter }[kind],
      ),
      events = [];
    fixture.componentInstance.openChange.subscribe((v) => events.push(v));
    const update = (opts) => {
      for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    };
    update({
      label: 'Actions',
      open: true,
      ...(kind === 'Tooltip'
        ? { description: 'Note' }
        : kind === 'Dropdown'
          ? { items: menuOptions }
          : {}),
    });
    await (kind === 'Tooltip' ? verifyTooltip : verifyControlledPopup)(
      fixture.nativeElement,
      update,
      events,
    );
  });

import { verifyPending } from '../../tests/overlayContract.mjs';
test('blocks repeat confirmation during a pending action', async (t) => {
  await verifyPending(async (props) => {
    const fixture = mount(t, DnPopconfirmAdapter);
    for (const [k, v] of Object.entries(props)) fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
    return [fixture.nativeElement, () => fixture.detectChanges()];
  });
});

import { nested, checkNested } from '../../tests/nestedMenu.mjs';
for (const controlled of [true, false])
  test('tracks nested Menu, controlled=' + controlled, async (t) => {
    const fixture = mount(t, DnMenuAdapter),
      events = [];
    for (const name of ['openKeysChange', 'selectItem'])
      fixture.componentInstance[name].subscribe((v) => events.push(v));
    const update = (opts) => {
      for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    };
    update({ ...nested, ...(controlled ? { openKeys: [] } : {}) });
    await checkNested(fixture.nativeElement, events, update, controlled);
  });

import {
  recordActions,
  checkRemote,
  checkRows,
  checkFilter,
  filtersCase,
  crudCase,
  checkCrud,
} from '../../tests/recordActions.mjs';
for (const [component, check] of [
  [DnTableAdapter, checkRows],
  [DnDataGridAdapter, checkRows],
  [DnFilterBarAdapter, checkFilter],
  [DnCrudViewAdapter, checkCrud],
])
  test('record actions ' + component.name, async (t) => {
    const { props, log } = recordActions();
    const initial = check === checkCrud ? crudCase : check === checkFilter ? filtersCase : props;
    const fixture = mount(t, component);
    const update = (opts) => {
      for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    };
    fixture.componentInstance.rowsChange?.subscribe((v) => log.push(v));
    fixture.componentInstance.valueChange?.subscribe((v) => log.push(v));
    update(initial);
    await check(fixture.nativeElement, log, update);
  });

import { formScenario, checkResults } from '../../tests/formResults.mjs';
test('discards stale form results and clears dependent fields', async (t) => {
  const { props, calls } = formScenario();
  const fixture = mount(t, DnFormViewAdapter);
  for (const [k, v] of Object.entries(props)) fixture.componentRef.setInput(k, v);
  fixture.detectChanges();
  await checkResults(fixture.nativeElement, calls);
});

test('waits for parent approval before loading a controlled page', async (t) => {
  const fixture = mount(t, DnDataGridAdapter);
  await checkRemote(fixture.nativeElement, (opts) => {
    for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
    fixture.detectChanges();
  });
});

for (const component of [DnModalAdapter, DnDrawerAdapter, DnCommandPaletteAdapter])
  test('tracks window state ' + component.name, async (t) => {
    const palette = component === DnCommandPaletteAdapter;
    const initial = {
      title: 'Actions',
      defaultOpen: true,
      ...(palette ? { items: paletteSettings.items, shortcut: true } : { mountPolicy: 'lazy' }),
    };
    const fixture = mount(t, component),
      events = [];
    const restore = mockDialog(fixture.nativeElement.ownerDocument);
    t.after(restore);
    fixture.componentInstance.openChange.subscribe((v) => events.push(v));
    const update = (opts) => {
      for (const [k, v] of Object.entries(opts)) fixture.componentRef.setInput(k, v);
      fixture.detectChanges();
    };
    update(initial);
    await verifyWindowState(fixture.nativeElement, events, update, palette);
  });

test('Mark preserves whitespace around partial matches', (t) => {
  const fixture = mount(t, DnMarkAdapter);
  fixture.componentRef.setInput('text', 'Задачи проекта');
  fixture.componentRef.setInput('query', 'проект');
  fixture.detectChanges();
  assert.equal(fixture.nativeElement.textContent, 'Задачи проекта');
  assert.equal(fixture.nativeElement.querySelector('mark').textContent, 'проект');
});

import { verifyList, groupFor, keyFor } from '../../tests/listParity.mjs';
test('retains grouped records during refresh', async (t) => {
  class Host {
    items = [];
    loading = false;
    keyFor = keyFor;
    groupFor = groupFor;
  }
  Component({
    imports: [DnListAdapter],
    template:
      '<ng-template #desc let-i="index">{{i}}</ng-template><ng-template #busy>Busy</ng-template><ng-template #empty>Empty</ng-template><dn-list-adapter [items]="items" [loading]="loading" [getKey]="keyFor" [getGroup]="groupFor" [descriptionTemplate]="desc" [loadingTemplate]="busy" [emptyTemplate]="empty" />',
  })(Host);
  const fixture = mount(t, Host);
  await verifyList(fixture.nativeElement, (items, loading) => {
    Object.assign(fixture.componentInstance, { items, loading });
    fixture.changeDetectorRef.markForCheck();
    fixture.detectChanges();
  });
});

test('opens a modal from a trigger template', async (t) => {
  const restore = mockDialog(document);
  t.after(restore);
  class Host {}
  Component({
    imports: [DnModalAdapter],
    template:
      '<ng-template #opener let-open="open" let-expanded="expanded"><button [attr.aria-expanded]="expanded" (click)="open()">Open</button></ng-template><dn-modal-adapter title="Details" [trigger]="opener" />',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  const root = fixture.nativeElement;
  root.querySelector('button').click();
  fixture.detectChanges();
  assert.equal(root.querySelector('button').getAttribute('aria-expanded'), 'true');
  assert.ok(root.querySelector('dialog'));
  root.querySelector('dialog button').click();
  fixture.detectChanges();
  assert.equal(root.querySelector('button').getAttribute('aria-expanded'), 'false');
});

import { externalModels } from '../../tests/externalControllers.mjs';
test('delegates edits and queue actions to external models', (t) => {
  class Host {
    models = externalModels(document);
  }
  Component({
    imports: [DnFormAdapter, DnUploadAdapter],
    template:
      '<dn-form-adapter [form]="models.form"><input name="name"/></dn-form-adapter><dn-upload-adapter label="Files" [upload]="models.upload"/>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  fixture.componentInstance.models.check(fixture.nativeElement);
});

test('renders item-aware tab and accordion content', (t) => {
  class Host {
    items = [{ label: 'Overview', value: 'home' }];
    expanded = ['home'];
  }
  Component({
    imports: [DnTabsAdapter, DnAccordionAdapter],
    template:
      '<ng-template #panel let-item><strong>{{item.value}}</strong></ng-template><dn-tabs-adapter label="Sections" [items]="items" [panel]="panel"/><dn-accordion-adapter [items]="items" [defaultExpanded]="expanded" [panel]="panel"/>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  assert.deepEqual(
    Array.from(fixture.nativeElement.querySelectorAll('strong'), (n) => n.textContent),
    ['home', 'home'],
  );
});

test('projects cover into Card before the body', (t) => {
  class Host {}
  Component({
    imports: [DnCardAdapter],
    template: '<dn-card-adapter title="Card"><span dnCover>Cover</span>Body</dn-card-adapter>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  const article = fixture.nativeElement.querySelector('article');
  assert.equal(article.querySelector('[data-slot=cover]').textContent, 'Cover');
  assert.equal(article.querySelector('[data-slot=body]').textContent, 'Body');
});

import { checkChoiceDefaults } from '../../tests/choiceDefaults.mjs';
test('resets local choices and restores declined radio changes in the correct form', async (t) => {
  class Host {
    events = [];
  }
  Component({
    imports: [DnCheckboxAdapter, DnRadioAdapter],
    template:
      '<form><dn-checkbox-adapter defaultChecked (checkedChange)="events.push($event)"/><dn-radio-adapter name="set" value="a" selected="a" (selectedChange)="events.push($event)"/><dn-radio-adapter name="set" value="b" selected="a" (selectedChange)="events.push($event)"/></form><form><dn-radio-adapter name="set" value="a" defaultChecked /></form>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  await checkChoiceDefaults(
    fixture.nativeElement,
    () => fixture.detectChanges(),
    fixture.componentInstance.events,
  );
});

test('limits and updates the notification queue', () =>
  verifyQueue(createToastQueue, (queue) => queue.items()));

test('pauses Toast on focus and hover and clears pending timers on destroy', (t) => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'] });
  class Host {
    calls = [];
  }
  Component({
    imports: [DnToastAdapter],
    template:
      '<dn-toast-adapter title="Saved" [duration]="1000" (openChange)="calls.push($event)"/><dn-toast-adapter title="Later" [duration]="5000" (openChange)="calls.push($event)"/>',
  })(Host);
  const fixture = mount(t, Host);
  fixture.detectChanges();
  const toast = fixture.nativeElement.querySelector('[data-ui=toast]');
  const button = toast.querySelector('button');
  t.mock.timers.tick(400);
  toast.dispatchEvent(new window.Event('mouseenter'));
  fixture.detectChanges();
  button.focus();
  fixture.detectChanges();
  toast.dispatchEvent(new window.Event('mouseleave'));
  fixture.detectChanges();
  t.mock.timers.tick(1500);
  button.blur();
  fixture.detectChanges();
  t.mock.timers.tick(599);
  const events = fixture.componentInstance.calls;
  assert.deepEqual(events, []);
  t.mock.timers.tick(1);
  assert.deepEqual(events, [false]);
  fixture.destroy();
  t.mock.timers.tick(6000);
  assert.deepEqual(events, [false]);
});
