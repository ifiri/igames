<script setup lang="ts">
import { Icon, useI18n } from '@modules/games/tower/tower.dependencies'

const { t } = useI18n()
</script>

<template>
  <div class="root">
    <div class="root__row">
      <div class="root-header">
        <div class="root__col">
          <span class="root__title">
            {{ t('tower.table.username') }}
          </span>
        </div>

        <div class="root__col">
          <span class="root__title">
            {{ t('tower.table.bet') }}
          </span>
        </div>

        <div class="root__col">
          <span class="root__title">
            {{ t('tower.table.coefficient') }}
          </span>
        </div>

        <div class="root__col">
          <span class="root__title">
            {{ t('tower.table.win') }}
          </span>
        </div>
      </div>

      <div class="root-buttons" />
    </div>

    <div class="root-body">
      <div v-for="idx of 5" :key="`top-bets-tower-${idx}`" class="root__row">
        <div class="root-body__row">
          <div class="root__col">
            <span class="white">Tanya</span>
          </div>

          <div class="root__col">
            <span class="white">10.00 ₽</span>
          </div>

          <div class="root__col">
            <span class="purple">x100.00</span>
          </div>

          <div class="root__col">
            <span class="green">1 000.00 ₽</span>
          </div>
        </div>

        <div class="root-buttons">
          <button class="root__button">
            <Icon name="send" />
          </button>

          <button class="root__button">
            <Icon name="security" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.purple {
  color: var(--purple);
}

.root {
  padding: 12px;
  border-radius: $radius;
  background: var(--gray-5);
  display: flex;
  flex-direction: column;
  gap: 8px;

  &__row {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 100%;
  }

  &-buttons {
    display: flex;
    align-items: center;
    gap: 8px;
    width: 92px;
    min-width: 92px;
  }

  &__button {
    width: 42px;
    height: 42px;
    border-radius: $radius;
    background: #15191C;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      color: var(--yellow);
    }
  }

  &__title {
    color: var(--gray-2);
    font-size: 12px;
    font-weight: 600;
    line-height: 120%;
    padding: 8px 12px;
  }

  &-header {
    display: flex;
    align-items: center;
    height: 30px;
    justify-content: space-between;
    gap: 8px;
    width: 100%;
  }

  &__col {
    width: 25%;

    &:first-child {
      width: 15%;
    }

    &:nth-child(2n) {
      display: flex;
      justify-content: center;
    }

    &:nth-child(3n) {
      display: flex;
      justify-content: center;
    }

    &:last-child {
      width: 15%;
      display: flex;
      justify-content: flex-end;
    }
  }

  &-body {
    display: flex;
    flex-direction: column;
    gap: 8px;

    .root__row {
        &:nth-child(1) {
          .root__col:first-child {
            display: flex;
            align-items: center;
            gap: 8px;

            &:before {
              content: "";
              display: block;
              background: url('/img/place/01.svg') center center no-repeat;
              background-size: contain;
              width: 24px;
              min-width: 24px;
              height: 24px;
            }
          }
        }

        &:nth-child(2) {
          .root__col:first-child {
            display: flex;
            align-items: center;
            gap: 8px;

            &:before {
              content: "";
              display: block;
              background: url('/img/place/02.svg') center center no-repeat;
              background-size: contain;
              width: 24px;
              min-width: 24px;
              height: 24px;
            }
          }
        }

        &:nth-child(3) {
          .root__col:first-child {
            display: flex;
            align-items: center;
            gap: 8px;

            &:before {
              content: "";
              display: block;
              background: url('/img/place/03.svg') center center no-repeat;
              background-size: contain;
              width: 24px;
              min-width: 24px;
              height: 24px;
            }
          }
        }
      }
    &__row {
      border-radius: $radius;
      background: #15191C;
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 42px;
      padding: 0 12px;
      font-size: 12px;
      font-weight: 700;
      line-height: 120%;

    }
  }
}
</style>
