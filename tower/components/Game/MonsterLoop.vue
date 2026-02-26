<script setup lang="ts">
import { onMounted, useState, watch } from '@modules/games/tower/tower.dependencies'

import { defineAsyncComponent } from 'vue'

interface Props {
  start?: number
  loopStart: number
  end: number
  data?: string
  fullAnimationMs: number
  loopAnimationMs: number
}

const props = defineProps<Props>()
const Vue3Lottie = defineAsyncComponent(async () => (await import('vue3-lottie')).Vue3Lottie)
const [frame, setFrame] = useState<number>(props?.start || 0)
const [lottie] = useState<any>(null)

onMounted(() => {
  play(props.end)
  setTimeout(() => setFrame(props.end), props.fullAnimationMs)
})

function play(localFrame: number) {
  lottie.value?.playSegments([frame.value, localFrame], true)
}

watch(() => frame.value, (localFrame: number) => {
  if (localFrame === props.end) {
    setFrame(props.loopStart)

    play(props.end)

    setTimeout(() => setFrame(props.end), props.loopAnimationMs)
  }
})
</script>

<template>
  <Vue3Lottie
    ref="lottie"
    :speed="1"
    renderer="canvas"
    :loop="false"
    :auto-play="true"
    :animation-data="data"
    :width="150"
    :height="156"
  />
</template>

<style scoped lang="scss">

</style>
