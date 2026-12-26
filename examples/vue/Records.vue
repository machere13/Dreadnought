<script setup lang="ts">
import {
  DnForm,
  DnFormField,
  DnFormView,
  DnFilterBar,
  DnTable,
  DnDataGrid,
  DnCrudView,
  DnTableHead,
  DnTableBody,
  DnTableRow,
  DnTableHeaderCell,
  DnTableCell,
} from '@dreadnought/ui/vue';
import { workspace as data, saveProject } from '../queue/records';
import { ref, computed } from 'vue';
const rows = ref<Record<string, string | number>[]>(data.rows),
  draft = ref(''),
  contact = ref(''),
  filter = ref<{ query: string; filters: Readonly<Record<string, string>> }>({
    query: '',
    filters: {},
  });
const total = computed(
  () =>
    rows.value.filter(
      (r) =>
        (!filter.value.filters['stage'] || r.stage === filter.value.filters['stage']) &&
        String(r.project).toLowerCase().includes(filter.value.query.toLowerCase()),
    ).length,
);
</script>
<template>
  <article class="access">
    <h1>Проекты команды</h1>
    <h2>Управление проектами</h2>
    <DnCrudView
      label="Проекты"
      selectable
      :columns="data.columns"
      :rows="rows"
      :filters="data.filters"
      :pageSize="4"
      :save="saveProject"
      @rowsChange="rows = $event"
    />
    <div class="accessFields">
      <section>
        <h2>Заявка на проект</h2>
        <DnFormView :fields="data.fields" @submitted="draft = $event.project" /><output>{{
          draft
        }}</output>
      </section>
      <section>
        <h2>Контакт команды</h2>
        <DnForm @submitted="contact = $event.owner"><DnFormField :field="data.owner" /></DnForm
        ><output>{{ contact }}</output>
      </section>
    </div>
    <h2>Реестр</h2>
    <DnDataGrid
      label="Проекты"
      selectable
      :columns="data.columns"
      :rows="rows"
      :filters="data.filters"
      :pageSize="4"
    />
    <h2>Сводка</h2>
    <DnFilterBar :filters="data.filters" @valueChange="filter = $event" />
    <DnTable label="Сводка"
      ><DnTableHead
        ><DnTableRow
          ><DnTableHeaderCell>Статус</DnTableHeaderCell
          ><DnTableHeaderCell>Проектов</DnTableHeaderCell></DnTableRow
        ></DnTableHead
      ><DnTableBody
        ><DnTableRow
          ><DnTableCell>{{ filter.filters['stage'] || 'Все' }}</DnTableCell
          ><DnTableCell>{{ total }}</DnTableCell></DnTableRow
        ></DnTableBody
      ></DnTable
    >
  </article>
</template>
