<script setup lang="ts">
import { AnimatedNumber, useI18n, useState, watch } from '@modules/games/tower/tower.dependencies'

interface Props {
  active: boolean
}

const props = defineProps<Props>()
const i18n = useI18n()
const [isStart, setIsStart] = useState<boolean>(true)

watch(() => props.active, (newValue: boolean) => {
  if (newValue)
    setTimeout(() => setIsStart(false), 870)
})
</script>

<template>
  <div class="gt-game-win" :class="{ 'gt-game-win--active': active }">
    <div
      v-if="active"
      :class="`gt-game-win__element gt-game-win__text${isStart ? '--start' : ''}${i18n.locale.value === 'ru' ? '' : '--en'}`"
    />

    <div
      v-if="active"
      :class="`gt-game-win__element gt-game-win__flag${isStart ? '--start' : ''}`"
    />

    <div v-if="active" class="gt-game-win__amount">
      <AnimatedNumber :to="150" :duration="2500" class="c-rub" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.gt-game-win {
  position: absolute;
  top: 0;
  bottom: 0;
  right: 0;
  left: 0;
  transition: .3s;
  transform: translateY(-100%);

  &__amount {
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    top: 58%;
    z-index: 100;
    border-radius: 10px;
    opacity: 0.5;
    background: #001D37;
    padding: 16px 32px;

    & > span {
      color: #FFB000;
      text-align: center;
      text-shadow: 0 2px 4px #000;
      font-family: 'Gentium Book Plus';
      font-size: 32px;
      font-weight: 700;
      line-height: 24px;
    }
  }

  &--active {
    transform: translateY(0);
  }

  z-index: 50;
  &__element {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;
    height: 100%;
    will-change: transform;
    transform-origin: center center;
    transition: 0.3s;

    background-repeat: no-repeat;
    background-size:  cover;
    background-position: center center;
  }

  &__text {
    background-image: url('/img/tower/tower-win-text-animated.svg');
    z-index: 60;
    &--en {
      background-image: url('/img/tower/tower-win-text-animated-en.svg');
    }

    &--start {
      background-image: url('/img/tower/tower-win-start-text-animated.svg');

      &--en {
        background-image: url('/img/tower/tower-win-start-text-animated-en.svg');
      }
    }
  }
  &__flag {
    z-index: 55;
    background-image: url('/img/tower/tower-win-flag-animated.svg');

    &--start {
      background-image: url('/img/tower/tower-win-start-flag-animated.svg');
    }
  }

  background-repeat: no-repeat;
  background-image: url('/img/tower/win.svg');
  background-size:  cover;
  background-position: center center;
}
</style>
