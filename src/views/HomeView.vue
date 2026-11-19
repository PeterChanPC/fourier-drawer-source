<template>
  <div class="page flex flex-col a-center j-center">
    <div ref="svgContainer" v-html="svg" v-show="false"></div>
    <Drawer ref="drawer" :svgPath="svgPath" :viewboxWidth="viewboxWidth" :viewboxHeight="viewboxHeight" />
    <div class="flex a-center j-center mt-20 mb-20">
      <button @click="switchSvg('sign')" class="underline-m">PeterChanPC</button>
      <button @click="switchSvg('note')" class="underline-m">Music Note</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import noteSvg from '@/assets/img/note.svg?raw'
import signSvg from '@/assets/img/signature.svg?raw'
import Drawer from '@/components/drawer.vue'
import { ref, useTemplateRef, onMounted, onUpdated } from 'vue'

const svgContainer = useTemplateRef<HTMLDivElement>('svgContainer')
const svg = ref<string | undefined>(signSvg)
const svgPath = ref<SVGPathElement | undefined>()
const viewboxWidth = ref<number>(400)
const viewboxHeight = ref<number>(200)

onMounted(() => {
  const path = svgContainer.value?.querySelector('path')
  svgPath.value = path ? path : undefined
})

onUpdated(() => {
  const path = svgContainer.value?.querySelector('path')
  svgPath.value = path ? path : undefined
})

function switchSvg(name: string): void {
  switch (name) {
    case 'sign':
      svg.value = signSvg
      viewboxWidth.value = 400
      viewboxHeight.value = 200
      break
    case 'note':
      svg.value = noteSvg
      viewboxWidth.value = 200
      viewboxHeight.value = 200
      break
  }
}
</script>

<style scoped></style>
