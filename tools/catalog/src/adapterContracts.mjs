import assert from 'node:assert/strict';
export const controls = ['Button', 'DatePicker', 'TimePicker', 'TreeSelect', 'Slider'];
export const charts = [
  'BarChart',
  'BoxPlot',
  'CandlestickChart',
  'FunnelChart',
  'Gauge',
  'Heatmap',
  'Histogram',
  'LineChart',
  'PieChart',
  'RadarChart',
  'Sankey',
  'ScatterChart',
  'Treemap',
  'WaterfallChart',
];
export function instrument(name, code, vue) {
  const chart = charts.includes(name);
  const probe = chart
    ? `(parts) => {
 const box = document.createElement('section')
 box.dataset.composed='true'
 box.append(parts.plot)
 return [box]
 }`
    : `(component) => {
 const el = component.getControl()
 el.dataset.control='true'
 ;(el.querySelector('[role=slider]') ?? el).focus()
 }`;
  if (vue) {
    const attr = chart ? ':renderParts="probe"' : 'ref="control"';
    return code
      .replace('</script>', 'const probe = ' + probe + '\n</script>')
      .replace('<Dn' + name, '<Dn' + name + ' ' + attr)
      .replace(
        '</template>',
        (chart ? '' : '<button data-check @click="probe($refs.control)">Check</button>') +
          '</template>',
      );
  }
  if (name === 'Button')
    code = code
      .replace('import { DnButton }', 'import { DnButton, DnIcon }')
      .replace('imports: [DnButton]', 'imports: [DnButton,DnIcon]');
  return code
    .replace('class ExampleComponent {', 'class ExampleComponent {\n probe = ' + probe + ';\n')
    .replace(/template: (".*"),/, (_, raw) => {
      let value = JSON.parse(raw);
      if (name === 'Button')
        value =
          value
            .replace(
              '<button dnButton',
              '<button dnButton #control="dnButton" name="action" value="save"',
            )
            .replace('>{{', '><dn-icon name="search" />{{') +
          '<a dnButton href="/docs" target="_blank">Docs</a>';
      else value = value.replace(' ', chart ? ' [renderParts]="probe" ' : ' #control ');
      if (!chart) value += '<button data-check (click)="probe(control)">Check</button>';
      return 'template: ' + JSON.stringify(value) + ',';
    });
}
export async function verifyContract(page, name, vue) {
  if (charts.includes(name)) {
    const mark =
      {
        Heatmap: '[data-ui=heatmap-grid] [data-ui=heatmap-cell][role=img]',
        Treemap: '[data-ui=treemap-plot] [data-ui=treemap-tile]',
        BoxPlot: '[data-ui=box-plot-group] svg',
        Sankey: '[data-ui=sankey-item][data-kind=link] svg',
        CandlestickChart: '[data-ui=candlestick-candle] svg',
        WaterfallChart: '[data-ui=waterfall-step] svg',
        RadarChart: '[data-ui=radar-plot] [data-ui=radar-point]',
      }[name] ?? 'svg';
    const composed = page.locator('[data-composed]');
    await composed.locator(mark).first().waitFor({ timeout: 4000 });
    if (name === 'Sankey')
      assert.ok(
        await composed
          .locator(mark + ' path')
          .first()
          .evaluate(
            (path) => path.getTotalLength() > 0 && Number(path.getAttribute('stroke-width')) > 0,
          ),
      );
    assert.equal(await composed.locator('table').count(), 0);
    return;
  }
  await page.locator('[data-check]').click({ timeout: 4000 });
  const state = await page
    .locator('[data-control]')
    .evaluate(
      (el) => ({ tag: el.tagName, focused: el.contains(document.activeElement) }),
      undefined,
      { timeout: 4000 },
    );
  assert.deepEqual(state, {
    tag: name === 'Slider' ? 'DIV' : ['Button', 'TreeSelect'].includes(name) ? 'BUTTON' : 'INPUT',
    focused: true,
  });
  if (!vue && name === 'Button') {
    assert.equal(await page.locator('button[name=action][value=save] dn-icon').count(), 1);
    assert.equal(await page.locator('a[target="_blank"]').count(), 1);
  }
}
