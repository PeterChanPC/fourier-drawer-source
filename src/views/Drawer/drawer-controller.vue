<template>
  <div class="flex a-center j-center w-dvw">
    <button @click="$emit('togglePlay')" class="font-size-lg bold underline-m">
      <span v-if="!isPlaying">Play</span>
      <span v-if="isPlaying">Pause</span>
    </button>
  </div>
  <TransitionGroup name="slide-list" tag="div"
    class="relative flex a-center j-around w-full mt-20 pt-10 pr-10 pb-10 pl-10">
    <ControllerBtn :key="svgStore.prevSvgName" @switchSvg="$emit('switchSvg')" :name="svgStore.prevSvgName"
      class="absolute l-20dvw mr-10dvw fading-left" />
    <ControllerBtn :key="svgStore.currSvgName" @switchSvg="$emit('switchSvg')" :name="svgStore.currSvgName"
      class="absolute" />
    <ControllerBtn :key="svgStore.nextSvgName" @switchSvg="$emit('switchSvg')" :name="svgStore.nextSvgName"
      class="absolute r-20dvw ml-10dvw fading-right" />
  </TransitionGroup>
</template>

<script setup lang="ts">
import ControllerBtn from '@/views/Drawer/controller-btn.vue'
import { useSvgStore } from '@/stores/SvgStore/svg.store';

defineProps({
  isPlaying: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['togglePlay', 'switchSvg'])
const svgStore = useSvgStore()

function switchSvg(): void {
  emit('switchSvg')
}
</script>

<style scoped lang="scss"></style>