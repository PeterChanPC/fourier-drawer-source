<template>
  <button @click="toggle" class="relative w-32 h-32 bg-none border-none z-99 pointer user-select-none">
    <img :src="icons.cog" />
  </button>
  <Transition name="scale" mode="out-in">
    <nav v-if="isToggled"
      class="fixed t-0 r-0 flex flex-col w-auto h-auto max-h-80dvh mt-50 mr-10 ml-10 pt-20 pr-10 pb-20 pl-10 z-99 overflow-s no-scrollbar transform-origin-top-right border-radius-15 bg-glassy border">
      <span class="pl-10 pb-15 font-size-lg uppercase">Settings</span>
      <Slider v-for="name in SettingName" :text="name" :min="setting[name].min" :max="setting[name].max"
        :val="setting[name].val" :step="setting[name].step" @slide="(val) => slide(name, val)" />
    </nav>
  </Transition>
  <Transition name="fade">
    <div v-if="isToggled" class="fixed t-0 l-0 w-dvw h-dvh z-98" @click="toggleOff"></div>
  </Transition>
</template>

<script setup lang="ts">
import { useSettingStore } from '@/stores/SettingStore/setting.store'
import { SettingName } from '@/stores/SettingStore/d'
import { ref } from 'vue'
import Slider from '@/components/slider.vue'
import * as icons from '@/assets/img/d'

const settingStore = useSettingStore()
const setting = settingStore.setting

let isToggled = ref<boolean>(false)

function toggle(): void {
  isToggled.value = !isToggled.value
}

function toggleOff(): void {
  isToggled.value = false
}

function slide(name: SettingName, val: number): void {
  settingStore.changeSetting(name, val)
}
</script>

<style scoped lang="scss"></style>
