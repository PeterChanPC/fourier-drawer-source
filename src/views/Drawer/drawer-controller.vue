<template>
  <div class="flex a-center j-center w-dvw mt-10 mb-10">
    <button @click="$emit('togglePlay')" class="font-size-xl bold underline-m">
      <span v-if="!isPlaying">Play</span>
      <span v-if="isPlaying">Pause</span>
    </button>
  </div>
  <TransitionGroup name="slide-grid" tag="div" class="relative grid grid-group a-center j-center w-full mt-10 mb-10">
    <button v-for="(name, index) in visibleSvgNames" :key="name" @click="switchSvg(name)"
      class="relative row-1 flex a-center j-center w-auto h-30 ml-auto mr-auto txt-nowrap font-size-xs"
      :class="{ 'col-2 fading-left': index === 0, 'col-3 pointer-none': index === 1, 'col-4 fading-right': index === 2 }">
      <span class="transition-400" :class="{ 'scale-12/10': index === 1 }">
        {{ name }}
      </span>
    </button>
  </TransitionGroup>
</template>

<script setup lang="ts">
import { useSvgStore } from '@/stores/SvgStore/svg.store';
import type { SvgName } from '@/stores/SvgStore/d';
import { computed } from 'vue';

defineProps({
  isPlaying: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['togglePlay', 'switchSvg'])
const svgStore = useSvgStore()
const visibleSvgNames = computed<Array<SvgName>>(() => [svgStore.prevSvgName, svgStore.currSvgName, svgStore.nextSvgName])

function switchSvg(name: SvgName): void {
  if (name === svgStore.currSvgName) return
  svgStore.switchSvg(name)
  emit('switchSvg')
}
</script>

<style scoped lang="scss">
.grid-group {
  grid-template-columns: 10px 1fr 1fr 1fr 10px;
}

.slide-grid-move,
.slide-grid-enter-active,
.slide-grid-leave-active {
  pointer-events: none !important;
  transition: all 0.4s ease !important;
}

.slide-grid-enter-from {
  transform: translateX(100px) scale(0.8) !important;
  opacity: 0 !important;
}

.slide-grid-leave-to {
  transform: translateX(-100px) scale(0.8) !important;
  opacity: 0 !important;
}
</style>