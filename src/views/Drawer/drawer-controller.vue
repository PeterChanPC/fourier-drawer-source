<template>
  <div class="flex a-center j-center w-dvw">
    <button @click="$emit('togglePlay')" class="font-size-lg bold underline-m">
      <span v-if="!isPlaying">Play</span>
      <span v-if="isPlaying">Pause</span>
    </button>
  </div>
  <div class="relative flex a-center j-center mt-10 pt-10 pr-10 pb-10 pl-10 w-80dvw fading-side">
    <ControllerBtn @switchSvg="$emit('switchSvg')" :name="SvgName.Signature" /> |
    <ControllerBtn @switchSvg="$emit('switchSvg')" :name="SvgName.MusicNote" />
  </div>
</template>

<script setup lang="ts">
import { SvgName } from '@/stores/SvgStore/d';
import ControllerBtn from '@/views/Drawer/controller-btn.vue'

defineProps({
  isPlaying: {
    type: Boolean,
    default: false,
  },
})
const emit = defineEmits(['togglePlay', 'switchSvg'])
</script>

<style scoped lang="scss"></style>