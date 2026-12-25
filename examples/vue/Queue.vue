<script setup lang="ts">
import { computed, ref } from 'vue'
import { DnButton, DnInput, DnTextArea, DnPagination, DnSwitch } from '@dreadnought/ui/vue'
import { queue } from '../queue/data'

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
  <DnInput class="search" v-model="query" aria-label="Поиск заявок"
    placeholder="Номер, тема или автор" @update:model-value="page = 1; active = undefined" />
  <p v-if="!result.total">Заявок не найдено</p>
  <ul>
    <li v-for="row in result.rows" :key="row.id">
      <small>№ {{ row.id }}</small>
      <div>
        <strong v-if="row.unread">{{ row.title }}</strong>
        <template v-else>{{ row.title }}</template>
        <small>{{ row.author }}</small>
        <label class="note" v-if="active === row.id">Заметка к заявке
          <DnTextArea v-model="notes[row.id]" :rows="3" :max-length="240" placeholder="Что нужно проверить?" />
        </label>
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
