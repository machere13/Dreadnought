const button = {
  disabled: 'boolean',
  loading: 'boolean',
  href: 'string',
  type: '"button" | "submit" | "reset"',
};
const toggle = {
  disabled: 'boolean',
  loading: 'boolean',
  invalid: 'boolean',
  required: 'boolean',
  defaultChecked: 'boolean',
};
const pagination = {
  total: 'number',
  current: 'number',
  pageSize: 'number',
  defaultCurrent: 'number',
  defaultPageSize: 'number',
  disabled: 'boolean',
  showTotal: 'boolean',
};
const change = '{ current: number; pageSize: number }';

const descriptions = {
  disabled: 'Отключает управление',
  loading: 'Блокирует действие во время загрузки',
  href: 'Адрес ссылки',
  type: 'Тип кнопки в форме',
  variant: 'Оформление кнопки',
  size: 'Размер кнопки',
  iconPosition: 'Положение иконки',
  tabindex: 'Порядок фокусировки',
  checked: 'Текущее значение',
  modelValue: 'Текущее значение для v-model',
  defaultChecked: 'Начальное значение',
  required: 'Обязательное поле',
  invalid: 'Состояние ошибки',
  inputId: 'Идентификатор поля',
  value: 'Значение при отправке формы',
  name: 'Имя поля в форме',
  label: 'Доступное имя',
  total: 'Общее количество записей. Обязательное свойство',
  current: 'Номер страницы',
  pageSize: 'Количество записей на странице',
  defaultCurrent: 'Начальная страница',
  defaultPageSize: 'Начальный размер страницы',
  showTotal: 'Показывает диапазон записей',
  simple: 'Компактный режим',
  summary: 'Шаблон подписи диапазона',
  slotClassNames: 'Классы элементов',
};

const controls = {
  Button: {
    defaults: { type: 'button', loading: false },
    vue: {
      props: { ...button, iconPosition: '"start" | "end"' },
      events: { click: 'MouseEvent' },
      template: '<TAG @click="saved = true">{{ saved ? "Сохранено" : "Сохранить" }}</TAG>',
    },
    angular: {
      props: { ...button, tabindex: 'number | string | null' },
      events: { dnActivate: 'MouseEvent' },
      template:
        '<button TAG (dnActivate)="saved = true">{{ saved ? "Сохранено" : "Сохранить" }}</button>',
    },
    state: 'saved',
    initial: false,
  },
  Switch: {
    defaults: { loading: false },
    vue: {
      props: { ...toggle, modelValue: 'boolean' },
      events: { 'update:modelValue': 'boolean' },
      template: '<TAG v-model="enabled">Уведомления</TAG>',
    },
    angular: {
      props: {
        ...toggle,
        checked: 'boolean',
        name: 'string',
        value: 'string',
        inputId: 'string',
        label: 'string',
      },
      events: { checkedChange: 'boolean', controlBlur: 'void' },
      template: '<TAG [(checked)]="enabled">Уведомления</TAG>',
    },
    state: 'enabled',
    initial: true,
  },
  Pagination: {
    defaults: { defaultCurrent: 1, defaultPageSize: 10, showTotal: false },
    vue: {
      props: pagination,
      events: { 'update:current': 'number', 'update:pageSize': 'number', change },
      template: '<TAG v-model:current="page" :total="37" :page-size="10" />',
    },
    angular: {
      props: {
        ...pagination,
        simple: 'boolean',
        label: 'string',
        summary: 'TemplateRef<PaginationSummary>',
      },
      events: { currentChange: 'number', pageSizeChange: 'number', pageChange: change },
      template: '<TAG [(current)]="page" [total]="37" [pageSize]="10" />',
    },
    state: 'page',
    initial: 1,
  },
};

function createBinding(name, control, framework, layer) {
  const ui = layer === 3;
  const vue = framework === 'vue';
  const exportName = ui ? 'Dn' + name : (vue ? '' : 'Dn') + name + 'Adapter';
  const importPath = ui
    ? '@dreadnought/ui/' + framework
    : '@dreadnought/' + framework + '/unstyled';
  const tag = vue
    ? exportName
    : name === 'Button'
      ? 'dnButton' + (ui ? '' : 'Adapter')
      : 'dn-' + name.toLowerCase() + (ui ? '' : '-adapter');
  const { props, events, template } = control[framework];
  const markup = template.replaceAll('TAG', tag);
  const statement = 'import { ' + exportName + " } from '" + importPath + "'";
  const { state, initial } = control;
  const code = vue
    ? `<script setup lang="ts">
import { ref } from 'vue'
${statement}

const ${state} = ref(${initial})
</script>

<template>
  ${markup}
</template>`
    : `import { Component } from '@angular/core'
${statement}

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [${exportName}],
  template: '${markup}',
})
export class ExampleComponent {
  ${state} = ${initial}
}`;
  const styledButton = ui && name === 'Button';
  const inputs = {
    ...props,
    ...(styledButton
      ? {
          variant: '"primary" | "secondary" | "outlined" | "ghosted"',
          size: '"default" | "compact"',
        }
      : {}),
    ...(vue && !ui && name === 'Pagination'
      ? { slotClassNames: 'Partial<Record<"summary" | "ellipsis" | "button", string>>' }
      : {}),
  };
  const slots = vue
    ? {
        Button: ['default', 'icon'],
        Switch: ui ? ['default'] : ['default', 'indicator'],
        Pagination: ['summary'],
      }[name]
    : [];
  const properties = Object.entries({ ...inputs, ...events }).map(([key, type]) => ({
    name: key,
    type,
    optional: key !== 'total',
    origin: 'library',
    kind: Object.hasOwn(events, key) ? 'event' : 'input',
  }));
  return {
    id: framework + (ui ? '-ui' : '-adapter'),
    framework,
    layer,
    exportName,
    importPath,
    description: markup,
    constraints: [markup],
    slots,
    propertyDescriptions: Object.fromEntries(
      properties.map((prop) => [
        prop.name,
        prop.kind === 'event'
          ? 'Событие ' + (vue ? '@' + prop.name : '(' + prop.name + ')')
          : descriptions[prop.name],
      ]),
    ),
    defaults: {
      disabled: false,
      ...control.defaults,
      ...(styledButton ? { variant: 'primary', size: 'default' } : {}),
    },
    contracts: [
      {
        returnType: vue ? 'DefineComponent' : name === 'Button' ? 'Directive' : 'Component',
        parameters: [],
        variants: [{ properties }],
      },
    ],
    brief: { props: Object.keys(inputs), note: markup },
    examples: [{ id: 'usage', code }],
  };
}

export function addFrameworkBindings(entries, versions) {
  for (const entry of entries) {
    if (entry.kind !== 'component' || !Object.hasOwn(controls, entry.name)) continue;
    for (const framework of ['vue', 'angular']) {
      if (!versions['@dreadnought/' + framework]) continue;
      for (const layer of [2, 3])
        entry.bindings.push(createBinding(entry.name, controls[entry.name], framework, layer));
    }
  }
}
