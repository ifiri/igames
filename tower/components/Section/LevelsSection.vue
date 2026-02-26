<script setup lang="ts">
import { LevelConfig } from '@modules/games/tower/tower.config'
import type { Level } from '@modules/games/tower/tower.types'
import { Icon, computed, getFormatBalance } from '../../tower.dependencies'

interface Props {
  currentLevel: number
  complexity: string
  levels: Level[]
  lost: boolean
  win: boolean
  mobile?: boolean
}

const props = defineProps<Props>()

const levelMonsterImg = computed<string>(() => {
  return LevelConfig.find(level => level.id === props.complexity)?.src || ''
})
const finalLevels = computed<Level[]>(() => {
  return props?.mobile ? props.levels.slice(Math.min(Math.max(props.currentLevel - 1, 0), 6), Math.max(props.currentLevel + 1, 2)) : props.levels
})
</script>

<template>
  <div class="root">
    <div v-for="(level, index) of finalLevels" :key="`level-${level.id}`" class="root-level" :class="{ 'root-level--active': level.id === currentLevel }">
      <div class="root-level__text">
        <p :class="{ yellow: currentLevel - 1 === index }">
          x{{ index }}
        </p>

        <p class="c-rub text-ellipsis overflow-hidden whitespace-nowrap" :class="{ yellow: level.id === currentLevel, white: level.id < currentLevel }">
          {{ getFormatBalance(level.sum, false) }}
        </p>
      </div>

      <div class="root-level__doors">
        <div v-for="item of level?.doorsCount || 4" :key="`level-doors${level.id}${item}`" class="root-level__door">
          <Icon
            v-if="!level?.monsterDoor?.includes(item) || (!lost && !win)"
            name="tower-door"
            class="w-5 h-5"
            :class="{ yellow: level.openedDoor === item && level.id <= currentLevel || lost }"
          />

          <img v-else :key="complexity" :src="levelMonsterImg">
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.root {
  background: var(--dark);
  border-radius: $radius;
  padding: 20px;

  display: flex;
  flex-direction: column-reverse;
  justify-content: space-between;
  gap: 12px;

  height: 100%;

  color: #576774;
  font-size: 12px;
  font-weight: 600;
  line-height: 120%;

  @include _1900 {
    gap: 7px;
  }

  @include _1399 {
    gap: 6px;
    padding: 12px 20px;
  }

  @include _768 {
    padding: 8px;
  }

  &-level {
    border-radius: $radius;
    background: var(--gray-5);
    height: 100%;
    min-height: 59px;
    padding: 0 12px;

    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;

    @include _1900 {
      min-height: 57px;
    }

    @include _1600 {
      min-height: 50px;
    }

    @include _1399 {
      min-height: 48px;
    }

    &--active {
      background: rgba(41, 48, 54, 0.90);
    }

    &__text {
      display: flex;
      flex-direction: column;
      gap: 6px;
      max-width: 120px;

      @include _1900 {
        max-width: 65px;
      }

      @include _1023 {
        max-width: unset;
      }

    }

    &__doors {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    &__door {
      width: 36px;
      height: 36px;
      border-radius: $radius;
      background: #15191C;

      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
