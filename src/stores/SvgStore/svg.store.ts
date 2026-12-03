import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { type ISvg, Svg, SvgName } from './d'

export const useSvgStore = defineStore('svg', () => {
  const svg = ref<ISvg>(Svg[SvgName.Signature])
  const svgNames: Array<SvgName> = Object.values(SvgName)

  function switchSvg(name: SvgName): void {
    svg.value = Svg[name]
  }

  const currSvgName = computed(() => svg.value.name)

  const prevSvgName = computed(() => {
    const index = svgNames.indexOf(svg.value.name)
    return svgNames[(index - 1 + svgNames.length) % svgNames.length] ?? SvgName.Signature
  })

  const nextSvgName = computed(() => {
    const index = svgNames.indexOf(svg.value.name)
    return svgNames[(index + 1) % svgNames.length] ?? SvgName.Signature
  })

  return { svg, switchSvg, currSvgName, prevSvgName, nextSvgName }
})
