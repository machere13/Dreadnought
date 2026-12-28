const options = [
  {
    value: 'ru',
    label: 'Россия',
    children: [
      { value: 'perm', label: 'Пермь' },
      { value: 'msk', label: 'Москва', disabled: true },
    ],
  },
  { value: 'kz', label: 'Казахстан', children: [{ value: 'almaty', label: 'Алматы' }] },
  { value: 'off', label: 'Недоступно', disabled: true },
];
const cities = [
  {
    label: 'Урал',
    options: [
      { label: 'Пермь', value: 'p' },
      { label: 'Курган', value: 'k', disabled: true },
    ],
  },
  { label: 'Омск', value: 'o' },
];
export const fields = {
  FloatingPanel: [
    {
      title: 'План',
      content: 'Уточнить сроки',
      footer: 'Сегодня',
      placement: 'bottom-right',
      defaultOpen: true,
      closeLabel: 'Закрыть',
    },
  ],
  MarkdownEditor: [
    {},
    { defaultPreview: 'live' },
    { defaultPreview: 'preview' },
    { disabled: true },
    { invalid: true, toolbar: false },
    { readOnly: true },
  ].map((props) => ({ label: 'Описание', defaultValue: 'План', ...props })),
  Upload: [{}, { disabled: true }, { dropzone: false }].map((props) => ({
    label: 'Выбрать файл',
    accept: '.pdf',
    dropzone: true,
    ...props,
  })),
  DatePicker: [
    {},
    { defaultValue: '2024-02-28', maxDate: '2024-02-29', minDate: '2024-02-01' },
    { mode: 'range', placeholder: ['Начало', 'Конец'], defaultValue: '2024-02-01/2024-02-29' },
    { invalid: true },
    { disabled: true },
    { readOnly: true, defaultValue: '2025-01-01' },
  ].map((props) => ({ label: 'Дата', placeholder: 'ГГГГ-ММ-ДД', allowClear: true, ...props })),
  TimePicker: [
    { minuteStep: 15, disabledTime: { hours: [2] } },
    { defaultValue: '00:00:00' },
    { showSeconds: true, defaultValue: '17:05:45' },
    { invalid: true },
    { disabled: true },
    { readOnly: true, defaultValue: '12:00:00' },
  ].map((props) => ({ label: 'Время', placeholder: 'ЧЧ:ММ', allowClear: true, ...props })),
  TreeSelect: [
    {},
    { defaultValue: ['perm'] },
    { multiple: true, defaultValue: ['perm', 'almaty'] },
    { disabled: true },
    { invalid: true },
    { items: [] },
  ].map((props) => ({
    items: options,
    label: 'Регион',
    placeholder: 'Выберите регион',
    showSearch: true,
    allowClear: true,
    ...props,
  })),
  Select: [
    { showSearch: true, allowClear: true },
    { multiple: true, defaultValue: ['p', 'o'], maxCount: 2, maxTagCount: 1, allowClear: true },
    { disabled: true, defaultValue: 'o' },
    { invalid: true, showSearch: true, options: [] },
    { loading: true },
    {
      virtual: { height: 144, itemHeight: 36 },
      options: Array.from({ length: 80 }, (_, i) => ({ label: 'Город ' + i, value: String(i) })),
    },
  ].map((props) => ({ label: 'Город', placeholder: 'Выберите город', options: cities, ...props })),
  Cascader: [
    {},
    { defaultValue: ['ru', 'perm'] },
    { disabled: true },
    { invalid: true },
    { options: [] },
  ].map((props) => ({ label: 'Регион', options, ...props })),
};
