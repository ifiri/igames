<script setup lang="ts">
import { Icon, useI18n } from '@modules/games/tower/tower.dependencies'

const i18n = useI18n()
</script>

<template>
  <div class="gt-bet-card">
    <div class="gt-bet-card-item">
      <span>Username</span>

      <p class="white text-ellipsis overflow-hidden whitespace-nowrap">
        linkms@list.ru
      </p>
    </div>

    <div class="gt-bet-card-item">
      <span>{{ i18n.t('tower.table.coefficient') }}</span>

      <p class="purple">
        {{ 'x100.00' }}
      </p>
    </div>

    <div class="gt-bet-card-item gt-bet-card-item-with-icon">
      <Icon name="send" />
    </div>

    <div class="gt-bet-card-item">
      <span> {{ i18n.t('tower.table.bet') }} </span>

      <p class="white">
        {{ '10.00 ₽' }}
      </p>
    </div>

    <div class="gt-bet-card-item">
      <span>{{ i18n.t('tower.table.win') }}</span>

      <p class="green">
        {{ '1 000.00 ₽' }}
      </p>
    </div>

    <div class="gt-bet-card-item gt-bet-card-item-with-icon">
      <Icon name="security" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.gt-bet-card {
  display: grid;
  gap: 4px;
  grid-template-columns: 9fr 9fr 2fr;
  grid-template-rows: 1fr 1fr;
  width: 100%;

  background: var(--gray-5);
  border-radius: $radius;
  padding: 8px;
  font-size: 13px;

  & .purple {
    color: var(--purple);
  }

  & p {
    font-weight: 600;
  }

  &-item {
    padding: 6px 8px;
    background: var(--dark);
    border-radius: $radius;

    &-with-icon {
      display: flex;
      align-items: center;
      justify-content: center;
      &:hover {
        color: var(--yellow);
      }
    }
  }
}
</style>
