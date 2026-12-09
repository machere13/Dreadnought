export const packages = [
  { name: '@dreadnought/core', directory: 'packages/core', entrypoints: ['.'], layer: 1, framework: null },
  { name: '@dreadnought/react', directory: 'packages/adapters/react', entrypoints: ['./logic', './unstyled'], layer: 2, framework: 'react' },
  { name: '@dreadnought/ui', directory: 'packages/ui', entrypoints: ['./react'], layer: 3, framework: 'react' },
  { name: '@dreadnought/themes', directory: 'packages/themes', entrypoints: [] },
];

const core = 'packages/core/src/components';
const adapter = 'packages/adapters/react/src';
const ui = 'packages/ui/src/adapters/react/components';
export const components = [
  { family: 'Fields', name: 'TreeSelect', sources: [adapter, ui] },
  { family: 'Fields', name: 'TimePicker', sources: [adapter, ui] },
  { family: 'Fields', name: 'DatePicker', sources: [adapter, ui] },
  { family: 'Fields', name: 'Upload', sources: [adapter, ui] },
  { family: 'Fields', name: 'Form', sources: [adapter, ui] },
  { family: 'DataDisplay', name: 'MarkdownPreview', sources: [adapter, ui] },
  { family: 'Fields', name: 'MarkdownEditor', sources: [adapter, ui] },
  { family: 'Feedback', name: 'Toast', sources: [core, adapter, ui] },
  { family: 'Feedback', name: 'Loader', sources: [core, adapter, ui] },
  { family: 'Feedback', name: 'Empty', sources: [core, adapter, ui] },
  { family: 'Feedback', name: 'Skeleton', sources: [core, adapter, ui] },
  { family: 'Feedback', name: 'Progress', sources: [core, adapter, ui] },
  { family: 'Navigation', name: 'Pagination', sources: [core, adapter, ui] },
  { family: 'Navigation', name: 'Steps', sources: [core, adapter, ui] },
  { family: 'Navigation', name: 'Tree', sources: [core, adapter, ui] },
  { family: 'Overlays', name: 'Tooltip', sources: [core, adapter, ui] },
  { family: 'Overlays', name: 'Popover', sources: [core, adapter, ui] },
  { family: 'Overlays', name: 'Modal', sources: [core, adapter, ui] },
  { family: 'Overlays', name: 'Drawer', sources: [core, adapter, ui] },
  { family: 'Overlays', name: 'FloatingPanel', sources: [core, adapter, ui] },
  { family: 'Overlays', name: 'CommandPalette', sources: [core, adapter, ui] },
  { family: 'Visualization', name: 'RadarChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'LineChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'BarChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'PieChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'ScatterChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'Heatmap', sources: [adapter, ui] },
  { family: 'Visualization', name: 'BoxPlot', sources: [adapter, ui] },
  { family: 'Visualization', name: 'FunnelChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'Treemap', sources: [adapter, ui] },
  { family: 'Visualization', name: 'WaterfallChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'Sankey', sources: [adapter, ui] },
  { family: 'Visualization', name: 'Gauge', sources: [adapter, ui] },
  { family: 'Visualization', name: 'CandlestickChart', sources: [adapter, ui] },
  { family: 'Visualization', name: 'Histogram', sources: [adapter, ui], tokenSource: 'BarChart' },
  { family: 'Controls', name: 'Button', sources: [core, adapter, ui] },
  { family: 'Controls', name: 'Toolbar', sources: [core, adapter, ui] },
  { family: 'Fields', name: 'Input', sources: [core, adapter, ui] },
  { family: 'Fields', name: 'TextArea', sources: [core, adapter, ui] },
  { family: 'Fields', name: 'Checkbox', sources: [core, adapter, ui] },
  { family: 'Fields', name: 'Switch', sources: [adapter, ui] },
  { family: 'Fields', name: 'Slider', sources: [adapter, ui] },
  { family: 'Fields', name: 'Radio', sources: [core, adapter, ui] },
  { family: 'Fields', name: 'Select', sources: [core, adapter, ui] },
  { family: 'DataDisplay', name: 'Table', sources: [core, adapter, ui] },
  { family: 'DataDisplay', name: 'List', sources: [core, adapter, ui] },
  { family: 'DataDisplay', name: 'Statistic', sources: [core, adapter, ui] },
  { family: 'DataDisplay', name: 'Badge', sources: [adapter, ui] },
  { family: 'Surfaces', name: 'Card', sources: [adapter, ui] },
  { family: 'Navigation', name: 'Tabs', sources: [core, adapter, ui] },
  { family: 'Navigation', name: 'Menu', sources: [adapter, ui] },
  { family: 'Navigation', name: 'Dropdown', sources: [adapter, ui] },
  { family: 'Navigation', name: 'Accordion', sources: [core, adapter, ui] },
  { family: 'DataDisplay', name: 'CodeBlock', sources: [adapter, ui] },
  { family: 'Feedback', name: 'Alert', sources: [adapter, ui] },
  { family: 'Layout', name: 'Layout', sources: [adapter, ui] },
  { family: 'Layout', name: 'Splitter', sources: [adapter, ui] },
  { family: 'Navigation', name: 'Breadcrumb', sources: [adapter, ui] },
  { family: 'DataDisplay', name: 'Icon', sources: [adapter, ui] },
  { family: 'DataDisplay', name: 'Mark', sources: [adapter, ui] },
];

export const capabilitySources = ['packages/core/src/actions/catalog.json', 'packages/core/src/behaviors/catalog.json', 'packages/core/src/patterns/catalog.json', 'packages/core/src/domains/charts/catalog.json', 'packages/core/src/domains/markdown/catalog.json', 'packages/core/src/domains/calendar/catalog.json', 'packages/core/src/domains/time/catalog.json', 'packages/adapters/react/src/collections/catalog.json', 'packages/adapters/react/src/editing/catalog.json'];

export function isCapabilityBinding(kind, binding) {
  return (binding.layer === 1 && binding.framework === null) ||
    (kind === 'pattern' && binding.layer === 2 && binding.framework === 'react');
}
