<script setup lang="ts">
import { ref } from 'vue';
import {
  DnTooltip,
  DnPopover,
  DnPopconfirm,
  DnMenu,
  DnDropdown,
  DnModal,
  DnDrawer,
  DnCommandPalette,
  DnFloatingPanel,
  DnSlider,
  DnButton,
} from '@dreadnought/ui/vue';
import { actions } from '../queue/actions';
const current = ref('edit'),
  level = ref(25),
  active = ref(''),
  nested = ref(false);
</script>
<template>
  <section class="controls">
    <h1>Проект</h1>
    <div style="display: flex; gap: 8px; flex-wrap: wrap">
      <DnTooltip label="Срок" description="До пятницы" />
      <DnPopover label="Детали">Обновлено вчера</DnPopover>
      <DnDropdown
        label="Действия"
        :items="actions"
        :value="current"
        @select-item="current = $event"
      />
    </div>
    <DnMenu label="Проект" :items="actions" :value="current" @select-item="current = $event" />
    <div>
      Готовность {{ level }}%<DnSlider
        label="Готовность"
        :value="level"
        @value-change="level = $event"
      />
    </div>
    <DnButton
      v-for="name in ['Проверка', 'Сводка', 'Команды', 'Помощь']"
      :key="name"
      @click="active = name"
      >{{ name }}</DnButton
    >
    <DnPopconfirm label="Сбросить" title="Сбросить прогресс?" @confirm="level = 0" />
    <DnModal title="Проверка" :open="active === 'Проверка'" @open-change="active = ''"
      ><DnButton @click="nested = true">Подробности</DnButton
      ><DnDrawer title="Подробности" :open="nested" @open-change="nested = false"
        >Готовность {{ level }}%</DnDrawer
      ></DnModal
    >
    <DnDrawer title="Сводка" :open="active === 'Сводка'" @open-change="active = ''"
      >Готовность {{ level }}%</DnDrawer
    >
    <DnCommandPalette
      title="Команды"
      :open="active === 'Команды'"
      :items="actions"
      @select-item="current = $event"
      @open-change="active = ''"
    />
    <DnFloatingPanel title="Помощь" :open="active === 'Помощь'" @open-change="active = ''"
      >Перетащите панель за заголовок</DnFloatingPanel
    >
  </section>
</template>
