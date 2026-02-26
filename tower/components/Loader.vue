<script setup lang="ts">
import { Icon } from '@modules/games/tower/tower.dependencies'

interface Props {
  progress: number
}

defineProps<Props>()
</script>

<template>
  <div class="root-tower-loader">
    <Icon name="monetka" class="root-tower-loader__icon" />

    <div class="root-tower-loader__bar">
      <div class="root-tower-loader__thumb" :style="`width: ${progress.toFixed()}%;`" />
    </div>

    <Icon name="bandana_games" class="root-tower-loader__icon2" />
  </div>
</template>

<style scoped lang="scss">
.root-tower-loader {
  width: 100%;
  height: 100%;
  background: var(--dark);
  border-radius: $radiusXl;
  position: relative;

  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  gap: 8px;

  &__bar {
    margin-top: 25px;
    height: 16px;
    width: 29.5%;
    padding: 2px;
    background: #363B40;
    border-radius: 30px;
  }

  &__thumb {
    height: 100%;
    max-width: 100%;
    border-radius: 30px;
    background-color: #E8B127;
    transition: width .1s;
  }

  &__icon {
    width: 30%;
    height: auto;
    color: #363B40;
  }

  &__icon2 {
    width: 25%;
    margin-top: 10px;
  }
}
</style>
