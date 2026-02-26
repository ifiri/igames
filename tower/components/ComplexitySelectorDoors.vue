<script setup lang="ts">
import { Icon, computed } from '@modules/games/tower/tower.dependencies'

interface Props {
  total: number
  monsters: number
}

const props = defineProps<Props>()

const finalDoors = computed <Array<'door' | 'monster'>>(() => {
  return Array.from({ length: props.total }, (_, index) => props.total - 1 - index < props.monsters ? 'monster' : 'door')
})
</script>

<template>
  <div class="tower-complexity-selector-doors">
    <div v-for="(item, index) of finalDoors" :key="`door-complexity-selector-${item + index}`" class="tower-complexity-selector-doors__item">
      <Icon v-if="item === 'door'" name="tower-door" class="yellow" />

      <Icon v-else name="tower-complexity-monster" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.tower-complexity-selector-doors {
  display: flex;
  gap: 4px;
  align-items: center;

  &__item {
    width: 24px;
    height: 24px;
    border-radius: 4px;
    background: #1D2327;
    color: var(--gray-2);
    display: flex;
    align-items: center;
    justify-content: center;
  }

}
</style>
