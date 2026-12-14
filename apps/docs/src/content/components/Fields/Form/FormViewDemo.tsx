import { FormView } from '@dreadnought/ui/react';
export function FormViewDemo() {
  return <FormView title="Доставка"
    fields={[
      { key: 'mode', label: 'Способ', type: 'select', required: true, options: ['Курьер', 'Самовывоз'] },
      { key: 'address', label: 'Адрес', required: true, visible: v => v.mode === 'Курьер' },
    ]}
    resetOnChange={{ mode: ['address'] }}
    onSubmit={values => values}
    renderResult={values => JSON.stringify(values)}
  />;
}
