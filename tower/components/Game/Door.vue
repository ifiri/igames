<script setup lang="ts">
import { ref, useState, watch } from '@modules/games/tower/tower.dependencies'
import Arka from '@modules/games/tower/animations/arka.svg'
import Stairs from '@modules/games/tower/animations/stairs.svg'

import { MonsterCombiner } from '@modules/games/tower/components'
import { defineAsyncComponent } from 'vue'
import Floor1 from '../../animations/doors/1.json'
import Floor2 from '../../animations/doors/2.json'
import Floor3 from '../../animations/doors/3.json'
import Floor4 from '../../animations/doors/4.json'
import Floor5 from '../../animations/doors/5.json'
import Floor6 from '../../animations/doors/6.json'
import Floor7 from '../../animations/doors/7.json'
import Floor8 from '../../animations/doors/8.json'

interface Props {
  monster?: boolean
  lost: boolean
  disabled?: boolean
  complexity: string
  floor: number
  win: boolean
  cashout: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['open', 'load'])
const Vue3Lottie = defineAsyncComponent(async () => (await import('vue3-lottie')).Vue3Lottie)
const floors = [Floor1, Floor2, Floor3, Floor4, Floor5, Floor6, Floor7, Floor8]
const DoorRef = ref<any>(null)
// const MonsterRef = ref<any>(null)
const [disabled, setDisabled] = useState<boolean>(false)
const [animationFrame, setAnimationFrame] = useState<number>(0)

const END_FRAME = 35
const HOVER_FRAME = 5
const START_FRAME = 0

function onLoad() {
  emit('load')
}
function onClick() {
  if (props.lost || props.disabled || disabled.value)
    return

  setDisabled(true)

  animationPlay(END_FRAME)

  emit('open')
}
function onMouseEnter() {
  if (animationFrame.value === END_FRAME || props.disabled)
    return

  animationPlay(HOVER_FRAME)
}
function onMouseLeave() {
  if (animationFrame.value === END_FRAME || props.disabled)
    return

  animationPlay(START_FRAME)
}
function animationPlay(finalFrame: number) {
  if (props.lost)
    return

  DoorRef.value?.playSegments([animationFrame.value, finalFrame], true)
  setAnimationFrame(finalFrame)
}

watch(() => props.win || props.lost || props.cashout, () => {
  setDisabled(false)
  if (animationFrame.value === END_FRAME)
    animationPlay(START_FRAME)
})
</script>

<template>
  <div class="gt-game-door">
    <div
      class="gt-game-door__shape"
      @mouseleave="onMouseLeave"
      @mouseenter="onMouseEnter"
      @click="onClick"
    />

    <Arka
      class="gt-game-door__layer gt-game-door__arka"
      :class="[animationFrame === HOVER_FRAME && 'gt-game-door__arka--hover']"
    />

    <MonsterCombiner v-if="animationFrame > 6 && monster" :complexity="complexity" class="gt-game-door__layer gt-game-door__monster" />

    <Stairs class="gt-game-door__layer gt-game-door__stairs" />

    <Vue3Lottie
      ref="DoorRef"
      class="gt-game-door__door"
      :speed="1.5"
      renderer="canvas"
      :loop="false"
      :auto-play="false"
      :animation-data="floors[floor - 1]"
      @on-animation-loaded="onLoad"
    />
  </div>
</template>

<style scoped lang="scss">
.gt-game-door {
  display: flex;
  height: 80%;
  aspect-ratio: 1 / 0.9558;
  position: relative;
  top: -6.5%;

  &__shape {
    position: absolute;
    left: 8%;
    right: 10%;
    top: 9%;
    bottom: 2%;
    cursor: pointer;
    clip-path: polygon(23% 90%, 77% 89%, 77% 32%, 76% 28%, 74% 25%, 71% 22%, 68% 20%, 65% 18%, 62% 16%, 58% 15%, 54% 15%, 50% 14%, 46% 15%, 43% 15%, 39% 16%, 36% 17%, 33% 18%, 30% 21%, 27% 23%, 25% 26%, 24% 29%, 23% 33%);
    z-index: 75;

    @include _767 {
      clip-path: none;
    }
  }

  &__stairs {
    z-index: 5;
  }
  &__monster {
    z-index: 10;
  }
  &__arka {
    z-index: 15;

    &--hover {
      filter: brightness(1.1);
    }
  }
  &__door {
    z-index: 20;
  }

  &__layer {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
  }

}
</style>
