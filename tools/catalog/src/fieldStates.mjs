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
export const fields = {
  Cascader: [
    {},
    { defaultValue: ['ru', 'perm'] },
    { disabled: true },
    { invalid: true },
    { options: [] },
  ].map((props) => ({ label: 'Регион', options, ...props })),
};
