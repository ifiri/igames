<script setup lang="ts">
import { computed, useElementSize, useState, watch } from '@modules/games/tower/tower.dependencies'

import First from '@modules/games/tower/animations/fire/1.json'
import Second from '@modules/games/tower/animations/fire/2.json'
import Third from '@modules/games/tower/animations/fire/3.json'
import Four from '@modules/games/tower/animations/fire/4.json'
import { defineAsyncComponent } from 'vue'

interface Props {
  order: number
  current?: number
  serial: number
}

const props = defineProps<Props>()

const Vue3Lottie = defineAsyncComponent(async () => (await import('vue3-lottie')).Vue3Lottie)

const INITIAL_FRAME = 0
const START_FRAME = 24
const FINAL_FRAME = 47
const FINAL_FRAME_TS = 700
const FINAL_FRAME_TS_FULL = 1170
const ANIMATIONS = [First, Second, Third, Four]

const [localKey, setLocalKey] = useState<number>(0)
const [animationStart, setAnimationStart] = useState<boolean>(false)
const [loopTimeout, setLoopTimeout] = useState<any>(null)
const [loopTimeout2, setLoopTimeout2] = useState<any>(null)
const [frame, setFrame] = useState<number>(INITIAL_FRAME)
const [rootRef] = useState<any>(null)
const elementSize = useElementSize(rootRef)

const style = computed<string>(() => {
  return `width: ${elementSize.height.value * 0.45}px;`
})
function play(to: number) {
  rootRef.value?.playSegments([frame.value, to], true)
}
function stop() {
  if (frame.value !== INITIAL_FRAME || animationStart.value) {
    clearTimeout(loopTimeout.value)
    clearTimeout(loopTimeout2.value)
    // play(INITIAL_FRAME)
    setFrame(INITIAL_FRAME)
    setAnimationStart(false)
    setLocalKey(localKey.value + 1)
  }
}

watch(() => props.current, (current) => {
  if (current === props.order) {
    play(FINAL_FRAME)
    setAnimationStart(true)
    setLoopTimeout2(setTimeout(() => setFrame(FINAL_FRAME), FINAL_FRAME_TS_FULL))
  }

  if (!current || current < props.order)
    stop()
})
watch(() => frame.value, (newValue: number) => {
  if (animationStart.value) {
    if (newValue === FINAL_FRAME) {
      setFrame(START_FRAME)

      play(FINAL_FRAME)
      setAnimationStart(true)

      setLoopTimeout(setTimeout(() => setFrame(FINAL_FRAME), FINAL_FRAME_TS))
    }
  }
  else {
    stop()
  }
})
</script>

<template>
  <div
    class="gt-game-fire"
    :style="style"
  >
    <Vue3Lottie
      ref="rootRef"
      :key="String(localKey)"
      class="gt-game-fire__animation"
      :speed="1"
      renderer="canvas"
      :loop="false"
      :auto-play="false"
      :animation-data="ANIMATIONS[serial]"
    />
  </div>
</template>

<style scoped lang="scss">
.gt-game-fire {
  position: absolute;
  transform: translateX(-50%);
  width: 150px;
  height: 100%;
  z-index: 60;

  &__animation {
    height: 100%;
  }
}
</style>
