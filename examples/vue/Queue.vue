<script setup lang="ts">
import { computed, ref } from 'vue'
import { DnCheckbox, DnRadio, DnSelect, DnButton, DnInput, DnTextArea, DnPagination, DnSwitch } from '@dreadnought/ui/vue'
import { queue, teams, createDrafts } from '../queue/data'

const drafts = ref(createDrafts())
const query = ref('')
const notes = ref<Record<number, string>>({})
const unread = ref(false)
const page = ref(4)
const result = computed(() => queue(unread.value, page.value, query.value))
const active = ref<number>()
</script>

<template>
  <header>
    <h1>Очередь заявок</h1>
    <DnSwitch v-model="unread" @update:model-value="page = 1; active = undefined">
      Только непрочитанные
    </DnSwitch>
  </header>
  <DnInput allow-clear class="search" v-model="query" aria-label="Поиск заявок"
    placeholder="Номер, тема или автор" @update:model-value="page = 1; active = undefined" />
  <p v-if="!result.total">Заявок не найдено</p>
  <ul>
    <li v-for="row in result.rows" :key="row.id">
      <small>№ {{ row.id }}</small>
      <div>
        <strong v-if="row.unread">{{ row.title }}</strong>
        <template v-else>{{ row.title }}</template>
        <small>{{ row.author }}</small>
        <div class="note" v-if="active === row.id">Заметка к заявке
          <DnTextArea aria-label="Заметка к заявке" auto-size :max-rows="6" show-count allow-clear v-model="notes[row.id]" :rows="3" :max-length="240" placeholder="Что нужно проверить?" />
          <DnSelect v-model="drafts[row.id].team" label="Команда" :options="teams" />
          <div class="priority" role="radiogroup" aria-label="Приоритет">
            <DnRadio v-model="drafts[row.id].priority" name="priority" value="normal">Обычный</DnRadio>
            <DnRadio v-model="drafts[row.id].priority" name="priority" value="high">Высокий</DnRadio>
          </div>
          <DnCheckbox v-model="drafts[row.id].done">Заявка решена</DnCheckbox>
        </div>
      </div>
      <DnButton size="compact" variant="secondary" :aria-expanded="active === row.id"
        @click="active = active === row.id ? undefined : row.id">
        {{ active === row.id ? 'Свернуть' : 'Открыть' }}
      </DnButton>
    </li>
  </ul>
  <footer>
    <span>Всего заявок — {{ result.total }}</span>
    <DnPagination v-model:current="page" :total="result.total" :page-size="10" @change="active = undefined" />
  </footer>
</template>
