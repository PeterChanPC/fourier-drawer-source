import { defineStore } from 'pinia'
import { ref } from 'vue'
import { type ISvg, Svg, SvgName } from './d'

export const useSvgStore = defineStore('svg', () => {
  const svg = ref<ISvg>(Svg[SvgName.Signature])

  function switchSvg(name: SvgName): void {
    switch (name) {
      case SvgName.Signature:
        svg.value = Svg[SvgName.Signature]
        break
      case SvgName.MusicNote:
        svg.value = Svg[SvgName.MusicNote]
        break
    }
  }

  return { svg, switchSvg }
})
