<script setup lang="ts">
import { ref } from 'vue';
import {
  DnLayout,
  DnSplitter,
  DnToolbar,
  DnCard,
  DnBreadcrumb,
  DnAccordion,
  DnTabs,
  DnSteps,
  DnTree,
} from '@dreadnought/ui/vue';
import { workspace as data } from '../queue/workspace';
const step = ref(2),
  status = ref('Черновик'),
  file = ref('Обзор');
function run(value: string) {
  status.value = value === 'save' ? 'Сохранено' : 'Экспорт запрошен';
}
</script>
<template>
  <DnLayout sidebar>
    <template #header><DnBreadcrumb label="Навигация" :items="data.path" /></template>
    <template #sidebar
      ><DnTree selectable
        label="Разделы"
        :items="data.files"
        @value-change="file = data.labels[$event] ?? $event"
    /></template>
    <div style="display: grid; gap: 20px; grid-template-columns: minmax(0, 1fr)">
      <DnToolbar label="Проект" :items="data.actions" @activate="run" />
      <DnSteps label="Этапы" :items="data.stages" :current="step" @current-change="step = $event" />
      <DnCard title="Публикация"
        ><template #extra>{{ step }} / 3</template>
        <DnTabs label="Материалы" :items="data.tabs" />
        <template #footer
          ><span role="status">{{ status }}</span></template
        >
      </DnCard>
      <DnSplitter label="Ширина списка" :min-first="150" :min-second="58" :default-size="200">
        <template #first
          ><DnTree selectable
            label="Файлы"
            :items="data.files"
            checkable
            @value-change="file = data.labels[$event] ?? $event" /></template
        >{{ file }}
      </DnSplitter>
      <DnAccordion multiple :items="data.details" />
    </div>
    <template #footer>Выбрано — {{ file }}</template>
  </DnLayout>
</template>
