<script setup lang="ts">
import { ref } from 'vue';
import {
  DnAvatar,
  DnAvatarGroup,
  DnBadge,
  DnMark,
  DnStatistic,
  DnList,
  DnTimeline,
  DnDescriptions,
  DnCodeBlock,
  DnButton,
} from '@dreadnought/ui/vue';
import { report as data } from '../queue/report';
const tasks = ref(data.tasks);
function finish(id: string) {
  tasks.value = tasks.value.filter((row) => row.id !== id);
}
</script>
<template>
  <article class="release">
    <header>
      <h1>Релиз 1.4</h1>
      <DnAvatarGroup :items="data.team" />
    </header>
    <div class="releaseGrid">
      <section>
        <h2>Пакет</h2>
        <DnDescriptions :items="data.details" bordered />
        <h2>Проверки <DnBadge :count="tasks.length" showZero /></h2>
        <DnList :items="tasks" label="Проверки" emptyText="Всё проверено"
          ><template #item="{ item }"><DnMark :text="item.label" query="Проверить" /></template
          ><template #actions="{ item }"
            ><DnButton @click="finish(item.id)">Готово</DnButton></template
          ></DnList
        >
      </section>
      <section>
        <h2>Сборка</h2>
        <DnStatistic label="Время сборки" :value="86" unit="с" :change="data.delta" />
        <DnTimeline label="История" :items="data.events" reverse />
        <div class="releaseOwner">
          <DnBadge overlay :count="3"
            ><DnAvatar name="Ирина Власова" tone="mint" size="large" /></DnBadge
          >Ирина Власова
        </div>
      </section>
    </div>
    <DnCodeBlock language="sh" :code="data.code" />
  </article>
</template>
