<script setup lang="ts">
import { ref } from 'vue'
import { DnCheckboxGroup, DnRadioGroup, DnEmpty, DnSkeleton, DnProgress, DnAlert, DnToast, DnToastViewport, DnButton } from '@dreadnought/ui/vue'
import { channels, frequency } from '../queue/notifications'

const selected = ref(['email'])
const period = ref('now')
const saved = ref(false)
</script>

<template>
  <section class="controls">
    <h1>Уведомления</h1>
    <DnAlert title="Настройки команды" description="СМС отключены администратором" show-icon closable />
    <DnCheckboxGroup name="channel" label="Каналы" v-model="selected" :options="channels" />
    <DnRadioGroup name="frequency" label="Когда отправлять" v-model="period" :options="frequency" />
    <DnProgress label="Выбрано каналов" :value="selected.length" :max="2" />
    <DnButton @click="saved = true">Сохранить</DnButton>
    <DnEmpty v-if="!selected.length" title="Каналы не выбраны" announce>
      <template #action><DnButton @click="selected = ['email']">Включить почту</DnButton></template>
    </DnEmpty>
    <DnSkeleton v-else label="Пример уведомления" :count="3" />
    <DnToastViewport placement="bottom-end">
      <DnToast v-model:open="saved" type="success" title="Настройки сохранены" :duration="5000" />
    </DnToastViewport>
  </section>
</template>
