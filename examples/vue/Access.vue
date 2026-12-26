<script setup lang="ts">
import { ref } from 'vue';
import { DnTreeSelect, DnCascader, DnTransfer } from '@dreadnought/ui/vue';
import { access as data } from '../queue/access';
const project = ref<string[]>([]);
const sections = ref<string[]>([]);
const people = ref(['mark', 'rita']);
</script>
<template>
  <article class="access">
    <h1>Доступ к проекту</h1>
    <div class="accessFields">
      <div>
        <h2>Проект</h2>
        <DnCascader
          label="Проект"
          placeholder="Выберите проект"
          :options="data.projects"
          v-model="project"
        />
      </div>
      <div>
        <h2>Разделы</h2>
        <DnTreeSelect
          label="Разделы"
          placeholder="Выберите разделы"
          multiple
          :items="data.sections"
          v-model="sections"
        />
      </div>
    </div>
    <h2>Участники</h2>
    <DnTransfer
      label="Участники"
      source-title="Команда"
      target-title="Есть доступ"
      :items="data.people"
      v-model="people"
    />
  </article>
</template>
