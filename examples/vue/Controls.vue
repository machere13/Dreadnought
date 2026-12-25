<script setup lang="ts">
import { ref } from 'vue'
import { DnIcon, DnInput, DnLoader, DnSwitch, DnTextArea } from '@dreadnought/ui/vue'

const pending = ref(true)
const count = ref('2')
const note = ref('')
</script>

<template>
  <section class="controls">
    <h1>Проверка полей</h1>
    <div class="symbols">
      <DnIcon name="search" label="Поиск" />
      <DnIcon name="calendar" />
      <DnIcon name="check" />
      <DnIcon name="filter" />
    </div>
    <DnInput type="number" v-model="count" aria-label="Количество" :min="0" :max="10" :step="2" prefix="Объём" suffix="шт." />
    <DnInput type="password" aria-label="Пароль" default-value="example" password-toggle />
    <DnTextArea aria-label="Заметка" v-model="note" auto-size :min-rows="2" :max-rows="5" :max-length="240" placeholder="Заметка" show-count allow-clear />
    <DnSwitch v-model="pending">Идёт загрузка</DnSwitch>
    <DnLoader :loading="pending" label="Загрузка" show-label>
      <div class="document">Документ готов</div>
    </DnLoader>
  </section>
</template>
