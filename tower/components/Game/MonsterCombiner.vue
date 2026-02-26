<script setup lang="ts">
import { computed } from '@modules/games/tower/tower.dependencies'

import GreenAnimation from '../../animations/green.json'
import OrangeAnimation from '../../animations/orange.json'
import PinkAnimation from '../../animations/pink.json'
import PurpleAnimation from '../../animations/purple.json'
import BlueAnimation from '../../animations/blue.json'
import { MonsterLoop } from '../index'

interface Props {
  complexity: string
}

interface MonsterConfig {
  data: any
  start: number
  end: number
  loopStart: number
  fullAnimationMs: number
  loopAnimationMs: number
}

const props = defineProps<Props>()

const currentMonsterConfig = computed<MonsterConfig>(() => {
  if (props.complexity === 'easy') {
    return {
      data: GreenAnimation,
      start: 0,
      end: 41,
      loopStart: 29,
      fullAnimationMs: 1300,
      loopAnimationMs: 550,
    }
  }
  if (props.complexity === 'normal') {
    return {
      data: OrangeAnimation,
      start: 0,
      end: 31,
      loopStart: 19,
      fullAnimationMs: 790,
      loopAnimationMs: 360,
    }
  }
  if (props.complexity === 'medium') {
    return {
      data: PinkAnimation,
      start: 0,
      end: 29,
      loopStart: 17,
      fullAnimationMs: 760,
      loopAnimationMs: 580,
    }
  }
  if (props.complexity === 'hard') {
    return {
      data: PurpleAnimation,
      start: 0,
      end: 58,
      loopStart: 35,
      fullAnimationMs: 1450,
      loopAnimationMs: 833,
    }
  }
  if (props.complexity === 'hardcore') {
    return {
      data: BlueAnimation,
      start: 0,
      end: 24,
      loopStart: 12,
      fullAnimationMs: 458,
      loopAnimationMs: 540,
    }
  }

  return {
    data: PurpleAnimation,
    start: 0,
    end: 26,
    loopStart: 18,
    fullAnimationMs: 1000,
    loopAnimationMs: 400,
  }
})
</script>

<template>
  <MonsterLoop
    :data="currentMonsterConfig.data"
    :start="currentMonsterConfig.start"
    :end="currentMonsterConfig.end"
    :loop-start="currentMonsterConfig.loopStart"
    :full-animation-ms="currentMonsterConfig.fullAnimationMs"
    :loop-animation-ms="currentMonsterConfig.loopAnimationMs"
  />
</template>

<style scoped lang="scss">

</style>
