<script setup lang="ts">
import { DnButton, DnIcon, DnSwitch, DnLoader } from '@dreadnought/ui/vue';
</script>
<template>
  <form class="parity">
    <DnButton
      ><template #icon><DnIcon name="search" /></template>Поиск</DnButton
    >
    <DnButton iconPosition="end" variant="outlined"
      ><template #icon><DnIcon name="search" /></template>Поиск</DnButton
    >
    <DnButton loading iconPosition="end"
      ><template #icon><DnIcon name="search" /></template>Поиск</DnButton
    >
    <DnButton disabled
      ><template #icon><DnIcon name="search" /></template>Поиск</DnButton
    >
    <DnSwitch name="alerts" defaultChecked>Уведомления</DnSwitch>
    <DnSwitch disabled>Архив</DnSwitch>
    <DnLoader loading label="Загрузка" showLabel />
  </form>
</template>
