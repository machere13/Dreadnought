import { createFrameworkReader } from './frameworkApi.mjs';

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
    vue: {
      template: '<TAG @click="saved = true">{{ saved ? "Сохранено" : "Сохранить" }}</TAG>',
    },
    angular: {
      template:
        '<button TAG (dnActivate)="saved = true">{{ saved ? "Сохранено" : "Сохранить" }}</button>',
    },
    state: 'saved',
    initial: false,
  },
  Switch: {
    vue: {
      template: '<TAG v-model="enabled">Уведомления</TAG>',
    },
    angular: {
      template: '<TAG [(checked)]="enabled">Уведомления</TAG>',
    },
    state: 'enabled',
    initial: true,
  },
  Pagination: {
    vue: {
      template: '<TAG v-model:current="page" :total="37" :page-size="10" />',
    },
    angular: {
      template: '<TAG [(current)]="page" [total]="37" [pageSize]="10" />',
    },
    state: 'page',
    initial: 1,
  },
};

function createBinding(name, control, framework, layer, read) {
  const ui = layer === 3;
  const vue = framework === 'vue';
  const exportName = ui ? 'Dn' + name : (vue ? '' : 'Dn') + name + 'Adapter';
  const importPath = ui
    ? '@dreadnought/ui/' + framework
    : '@dreadnought/' + framework + '/unstyled';
  const { properties, defaults, slots, selector, returnType } = read(importPath, exportName);
  const tag = vue ? exportName : (selector.match(/\[([^\]]+)\]/)?.[1] ?? selector);
  const { template } = control[framework];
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
          : (descriptions[prop.name] ?? prop.name),
      ]),
    ),
    defaults,
    ...(selector ? { selector } : {}),
    contracts: [
      {
        returnType,
        parameters: [],
        variants: [{ properties }],
      },
    ],
    brief: { props: properties.filter((p) => p.kind === 'input').map((p) => p.name), note: markup },
    examples: [{ id: 'usage', code }],
  };
}

export function addFrameworkBindings(entries, versions, root) {
  let read;
  for (const entry of entries) {
    if (entry.kind !== 'component' || !Object.hasOwn(controls, entry.name)) continue;
    for (const framework of ['vue', 'angular']) {
      if (!versions['@dreadnought/' + framework]) continue;
      read ??= createFrameworkReader(root);
      for (const layer of [2, 3])
        entry.bindings.push(
          createBinding(entry.name, controls[entry.name], framework, layer, read),
        );
    }
  }
}
