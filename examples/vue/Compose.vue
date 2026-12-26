<script setup lang="ts">
import {
  DnDatePicker,
  DnTimePicker,
  DnUpload,
  DnMarkdownPreview,
  DnMarkdownEditor,
} from '@dreadnought/ui/vue';
import { note, simulateUpload } from '../queue/compose';
import { ref } from 'vue';
const day = ref('2028-02-29'),
  time = ref('09:30:00'),
  text = ref(note);
</script>
<template>
  <article class="access">
    <h1>Планирование встречи</h1>
    <div class="accessFields">
      <div>
        <h2>Дата</h2>
        <DnDatePicker label="Дата" v-model="day" />
      </div>
      <div>
        <h2>Время</h2>
        <DnTimePicker label="Время" :minuteStep="15" v-model="time" />
      </div>
    </div>
    <h2>Материалы</h2>
    <DnUpload label="Прикрепить PDF" accept=".pdf" multiple :request="simulateUpload" />
    <h2>Повестка</h2>
    <DnMarkdownEditor label="Повестка" v-model="text" />
    <h2>В приглашении</h2>
    <DnMarkdownPreview :source="text" />
  </article>
</template>
