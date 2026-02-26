<script setup lang="ts">
import { getFormatBalance } from '@modules/games/tower/tower.dependencies'

interface Props {
  win: number
}

defineProps<Props>()
</script>

<template>
  <span class="root-win c-rub" :class="{ yellow: win > 0 }">
    {{ getFormatBalance(win, false) }}
  </span>
</template>

<style scoped lang="scss">
.root-win {
  border-radius: $radius;
  background: #15191C;

  min-width: 60px;
  height: 28px;

  padding: 4px 6px;
  display: flex;
  justify-content: center;
  align-items: center;

  font-size: 13px;
  font-weight: 600;
  line-height: 120%;
}
</style>
