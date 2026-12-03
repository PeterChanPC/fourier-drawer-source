<template>
  <svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"
    :viewBox="`0 0 ${svgStore.svg.viewboxWidth} ${svgStore.svg.viewboxHeight}`">
    <g :transform="`scale(${setting[SettingName.Scale].val})`" class="transform-origin-center">
      <defs>
        <marker id="arrow" :view-box="`0
          0
          ${setting[SettingName.VectorStrokeWidth].val}
          ${setting[SettingName.VectorStrokeWidth].val}`" :refX="setting[SettingName.VectorStrokeWidth].val + 3"
          :refY="(setting[SettingName.VectorStrokeWidth].val + 3) / 2"
          :markerWidth="setting[SettingName.VectorStrokeWidth].val + 3"
          :markerHeight="setting[SettingName.VectorStrokeWidth].val + 3" orient="auto-start-reverse" fill="currentColor"
          :stroke-opacity="setting[SettingName.VectorStrokeOpacity].val">
          <path
            :d="`M 0 0 L ${setting[SettingName.VectorStrokeWidth].val + 3} ${(setting[SettingName.VectorStrokeWidth].val + 3) / 2} L 0 ${setting[SettingName.VectorStrokeWidth].val + 3} z`" />
        </marker>
      </defs>
      <circle v-for="(prop, index) in circles" :r="prop.r" :cx="prop.cx" :cy="prop.cy" :key="`c${index}`" fill="none"
        stroke="currentColor" :stroke-width="setting[SettingName.CircleStrokeWidth].val"
        :stroke-opacity="setting[SettingName.CircleStrokeOpacity].val" />
      <line v-for="(prop, index) in vectors" :x1="prop.x1" :x2="prop.x2" :y1="prop.y1" :y2="prop.y2" :key="`v${index}`"
        stroke="currentColor" :stroke-width="setting[SettingName.VectorStrokeWidth].val"
        :stroke-opacity="setting[SettingName.VectorStrokeOpacity].val" marker-end="url(#arrow)" />
      <path fill="none" stroke="currentColor" :stroke-width="setting[SettingName.PathStrokeWidth].val"
        :stroke-opacity="setting[SettingName.PathStrokeOpacity].val" :d="d" />
    </g>
  </svg>
  <DrawerController @togglePlay="togglePlay" @switchSvg="resetAnimation" :isPlaying="isPlaying" />
</template>

<script setup lang="ts">
import DrawerController from '@/views/Drawer/drawer-controller.vue'
import { SettingName } from '@/stores/SettingStore/d';
import { useSettingStore } from '@/stores/SettingStore/setting.store';
import { useSvgStore } from '@/stores/SvgStore/svg.store';
import { ref, computed, watch, onMounted } from 'vue'

const settingStore = useSettingStore()
const setting = settingStore.setting

const svgStore = useSvgStore()

const viewboxCenterX = computed(() => svgStore.svg.viewboxWidth / 2)
const viewboxCenterY = computed(() => svgStore.svg.viewboxHeight / 2)
const xn = ref<Array<{ x: number; y: number }>>([])
const xk = ref<Array<{ A: number; re: number; im: number; phase: number }>>([])

function calXn(): void {
  // extract Xn out of svg path element into a list of N elements
  if (!svgStore.svg.path) return
  for (let t = 0; t <= 1; t += 1 / setting.N.val) {
    const pathLength: number = svgStore.svg.path.getTotalLength()
    const dist: number = t * pathLength
    const point: DOMPoint = svgStore.svg.path.getPointAtLength(dist)
    xn.value!.push({ x: point.x - viewboxCenterX.value, y: point.y - viewboxCenterY.value })
  }
}

// Discrete Fourier Transform
// Xk = (1 / N) * Sum(xn * exp(i * 2 * pi * k * n / N)) from n = 0 to N - 1
// Amplitude = |Xk| = sqrt(real part ** 2 + imaginary part ** 2)
// Phase = arctan(imaginary part, real part)
function calXk(): void {
  for (let k = -setting.N.val / 2; k < setting.N.val / 2; k++) {
    let re: number = 0 // Real part
    let im: number = 0 // Imaginary part
    let A: number = 0 // Amplitude
    let phase: number = 0 // Phase

    // Summing over n = 0 to N - 1
    for (let n = 0; n < setting.N.val; n++) {
      const phi = -(2 * Math.PI * k * n) / setting.N.val
      const x = xn.value[n]!.x
      const y = xn.value[n]!.y
      re += x * Math.cos(phi) + y * Math.sin(phi)
      im += y * Math.cos(phi) - x * Math.sin(phi)
    }

    // devided by N
    re /= setting.N.val
    im /= setting.N.val

    A = Math.sqrt(re * re + im * im)
    phase = Math.atan2(im, re)
    xk.value.push({ A, re, im, phase })
  }
}

const circles = ref<Array<{ r: number; cx: number; cy: number; phase: number }>>([])
const vectors = ref<Array<{ x1: number; y1: number; x2: number; y2: number }>>([])
const dt = computed<number>(() => (2 * Math.PI * setting.Speed.val) / setting.N.val)
const d = ref<string>("M ")

let t: number = 0
let isPlaying = ref<boolean>(false)

function animate(): void {
  let prevCx: number = viewboxCenterX.value
  let prevCy: number = viewboxCenterY.value

  for (let k = -setting.N.val / 2; k < setting.N.val / 2; k++) {
    const index: number = k + setting.N.val / 2
    const r: number = xk.value[index]!.A
    const phase: number = k * t + xk.value[index]!.phase

    circles.value[index] = { r: r, cx: prevCx, cy: prevCy, phase: phase }

    const currCx: number = prevCx + r * Math.cos(phase)
    const currCy: number = prevCy + r * Math.sin(phase)

    vectors.value[index] = { x1: prevCx, y1: prevCy, x2: currCx, y2: currCy }

    prevCx = currCx
    prevCy = currCy
  }

  t += dt.value

  if (t <= 20 * Math.PI) {
    d.value += `${prevCx} ${prevCy} `
  }

  if (isPlaying.value) {
    requestAnimationFrame(animate)
  }
}

function togglePlay(): void {
  isPlaying.value = !isPlaying.value
}

function resetAnimation(): void {
  xn.value = []
  xk.value = []
  circles.value = []
  vectors.value = []
  t = 0
  d.value = "M "
  calXn()
  calXk()
}

watch(isPlaying, () => {
  if (isPlaying.value) requestAnimationFrame(animate)
})

watch(setting.N, () => {
  resetAnimation()
})

let isFirstLoad: boolean = true
onMounted(() => {
  resetAnimation()
  if (isFirstLoad) {
    isFirstLoad = false
    isPlaying.value = true
  }
})
</script>

<style scoped lang="scss"></style>
