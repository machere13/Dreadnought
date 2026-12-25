<script setup lang="ts">
import { computed, ref } from 'vue'
import { DnButton, DnPagination, DnSwitch } from '@dreadnought/ui/vue'
import { queue } from '../queue/data'

const unread = ref(false)
const page = ref(4)
const result = computed(() => queue(unread.value, page.value))
const active = ref<number>()
</script>

<template>
  <header>
    <h1>Очередь заявок</h1>
    <DnSwitch v-model="unread" @update:model-value="page = 1; active = undefined">
      Только непрочитанные
    </DnSwitch>
  </header>
  <ul>
    <li v-for="row in result.rows" :key="row.id">
      <small>№ {{ row.id }}</small>
      <div>
        <strong v-if="row.unread">{{ row.title }}</strong>
        <template v-else>{{ row.title }}</template>
        <small>{{ row.author }}</small>
        <p v-if="active === row.id">Заявка № {{ row.id }} передана в поддержку</p>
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
