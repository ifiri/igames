<script lang="ts" setup>
import { getFormatBalance, useI18n } from '@modules/games/tower/tower.dependencies'

interface Props {
  minBet: number
  maxBet: number
  rtp: number
  maxWin: number
  maxCoef: number
}

defineProps<Props>()
const { t } = useI18n()
</script>

<template>
  <div>
    <div class="game-description">
      <h2>{{ t('tower.gameDescription.title') }}</h2>

      <p class="text">
        {{ t('airblast.faq.text') }}
      </p>

      <h2>{{ t('tower.gameDescription.limits.title') }}</h2>

      <div class="game-limits">
        <div class="block-dark">
          <p>{{ t('tower.gameDescription.limits.rtp') }}</p>

          <span class="yellow">{{ rtp }}%</span>
        </div>

        <div class="block-dark">
          <p>{{ t('tower.gameDescription.limits.min') }}</p>

          <span class="c-rub">{{ getFormatBalance(minBet, false) }}</span>
        </div>

        <div class="block-dark">
          <p>{{ t('tower.gameDescription.limits.max') }}</p>

          <span class="c-rub">{{ getFormatBalance(maxBet, false) }}</span>
        </div>

        <div class="block-dark">
          <p>{{ t('tower.gameDescription.limits.minX') }}</p>

          <span class="purple">x{{ maxCoef.toLocaleString() }}</span>
        </div>

        <div class="block-dark">
          <p>{{ t('airblast.limits.profit') }}</p>

          <span class="c-rub">{{ getFormatBalance(maxWin, false) }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.game-description {
  color: var(--white);
  line-height: 1.6;

  h2 {
    margin: 20px 0;
    font-size: 16px;
    &:first-child{
      margin-top: 0;
    }
  }

  .text {
    margin: 16px 0;
  }
}

.game-limits {
  display: grid;
  gap: 8px;

  .block-dark {
    border-radius: 6px;
    background: var(--gray-5);
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 50px;
    padding: 0 12px;
  }
}
</style>
