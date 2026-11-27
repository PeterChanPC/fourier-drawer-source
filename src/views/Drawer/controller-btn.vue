<template>
  <button @click="switchSvg" class="relative flex a-center j-center pb-5"
    :class="{ 'o-1/2': svgStore.svg.name === name }">
    <span>
      {{ name }}
    </span>
  </button>
</template>

<script setup lang="ts">
import { SvgName } from '@/stores/SvgStore/d';
import { useSvgStore } from '@/stores/SvgStore/svg.store';
import type { PropType } from 'vue';

const svgStore = useSvgStore()

const props = defineProps({
  name: {
    type: String as PropType<SvgName>,
    default: SvgName.Signature,
  },
})

function switchSvg(): void {
  if (svgStore.svg.name === props.name) return
  svgStore.switchSvg(props.name)
  emit('switchSvg')
}

const emit = defineEmits(['switchSvg'])
</script>

<style scoped lang="scss"></style>