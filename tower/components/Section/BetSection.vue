<script setup lang="ts">
import { AnimatedNumber, Button, computed, useError, useI18n, useLocalePath, useModalLayer, useState, useUserStore, vMaska } from '@modules/games/tower/tower.dependencies'

import type { Level } from '@modules/games/tower/tower.types'
import { ComplexitySelector } from '../index'

interface Props {
  fullscreen?: boolean
  complexity: string
  currentLevel: Level | undefined
  level: number
  lost: boolean
  win: boolean
  amount: string
}

const props = defineProps<Props>()
const emit = defineEmits(['changeComplexity', 'play', 'cashout', 'input'])
const { t } = useI18n()
const modalLayer = useModalLayer()
const userStore = useUserStore()
const localePath = useLocalePath()
const [inputInFocus, setInputInFocus] = useState<boolean>(false)

const minBet = 0.01
const maxBet = 20000

function onChangeComplexity(value: string) {
  emit('changeComplexity', value)
}
function onFocus() {
  setInputInFocus(true)
}
function onBlur() {
  setInputInFocus(false)
}
function onHalfAmount() {
  setAmount(String(Math.max(Number(props.amount) / 2, minBet)))
}
function onDoubleAmount() {
  setAmount(String(Math.min(Number(props.amount) * 2, maxBet)))
}
function onIncreaseAmount() {
  setAmount(String(Math.min(Number(props.amount) + 1, maxBet)))
}
function onDecreaseAmount() {
  setAmount(String(Math.min(Number(props.amount) - 1, maxBet)))
}

function onPlay() {
  if (!userStore.isLogged) {
    modalLayer.show('auth', { type: 'signIn', path: localePath('/tower') })
    return
  }

  if (Number(props.amount) < minBet) {
    useError(t('tower.betSection.minError') + minBet, { id: 'tower.betSection.minError' })

    return
  }

  if (Number(props.amount) > maxBet) {
    useError(t('tower.betSection.maxError') + maxBet, { id: 'tower.betSection.maxError' })

    return
  }

  emit('play')
}
function onCashout() {
  emit('cashout')
}
function setAmount(value: string) {
  emit('input', value)
}
function onInput(event: Event & { target: HTMLInputElement }) {
  const value = event.target?.value

  if (Number(value) >= maxBet) {
    event.stopPropagation()
    event.preventDefault()
    event.target.value = String(maxBet)
  }

  const max = String(Math.min(Number(value), maxBet))

  setAmount(max)
}

const disabled = computed<boolean>(() => props.level > 0 && !props.lost && !props.win)
</script>

<template>
  <div class="gt-bet-section" :class="[fullscreen && 'gt-bet-section--fullscreen']">
    <ComplexitySelector :disabled="disabled" :complexity="complexity" @change="onChangeComplexity" />

    <div class="gt-bet-section-input-wrapper">
      <div class="gt-bet-section-input-buttons gt-bet-section-input-buttons--left">
        <button class="gt-bet-section-input__button" :disabled="Number(amount) <= minBet || disabled" @click="onHalfAmount">
          {{ '½' }}
        </button>

        <button class="gt-bet-section-input__button" :disabled="Number(amount) <= minBet || disabled" @click="onDecreaseAmount">
          {{ '-' }}
        </button>
      </div>

      <input
        v-maska
        :value="amount"
        :placeholder="!inputInFocus ? '0.00 ₽' : ''"
        class="gt-bet-section-input"
        type="text"
        data-maska="#0000000000.##"
        :disabled="level > 0 && !lost && !win"
        data-maska-tokens="0:[0-9]:optional"
        @input="onInput"
        @blur="onBlur"
        @focus="onFocus"
      >

      <div class="gt-bet-section-input-buttons">
        <button class="gt-bet-section-input__button" :disabled="Number(amount) >= maxBet || disabled" @click="onIncreaseAmount">
          {{ '+' }}
        </button>

        <button class="gt-bet-section-input__button" :disabled="Number(amount) >= maxBet || disabled" @click="onDoubleAmount">
          {{ 'X2' }}
        </button>
      </div>
    </div>

    <Button v-if="!disabled" rounded="xl" class="gt-bet-section__button" @click="onPlay">
      {{ t('tower.betSection.play') }}
    </Button>

    <Button v-else :disabled="level <= 1" type="green" rounded="xl" class="gt-bet-section__button gt-bet-section__button--green" @click="onCashout">
      <AnimatedNumber :to="currentLevel?.sum || 0" :duration="300" />

      <br>

      {{ t('tower.betSection.cashout') }}
    </Button>
  </div>
</template>

<style scoped lang="scss">
.gt-bet-section {
  border-radius: $radius;
  background: var(--gray-5);
  padding: 12px;
  grid-template-columns: minmax(340px, 1fr) minmax(275px, 1fr) minmax(150px, 1fr);
  display: grid;
  gap: 12px;

  @include _989 {
    grid-template-columns: minmax(320px, 1fr) minmax(235px, 1fr) minmax(150px, 250px);
  }

  @include _768 {
    padding: 8px;
    display: flex;
    flex-direction: column-reverse;
    gap: 8px;
  }

  &--fullscreen {
    grid-template-columns: 1fr;
  }

  &-input {
    height: 64px;
    border-radius: $radius;
    background: var(--black);
    padding: 8px 12px;
    color: var(--white);
    font-size: 16px;
    font-weight: 700;
    line-height: 120%;
    text-align: center;

    &-wrapper {
      position: relative;
    }

    &-buttons {
      position: absolute;
      right: 12px;
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      gap: 8px;

      &--left {
        left: 12px;
        right: unset;
      }
    }

    &__button {
      width: 32px;
      height: 32px;
      border-radius: $radius;
      background: var(--gray-5);
      color: var(--gray-2);
      font-size: 16px;
      font-weight: 500;
      line-height: 120%;

      &:not([disabled]):hover {
        color: var(--yellow);
      }
    }
  }

  &__button {
    border-radius: $radius;
    height: 64px;
    color: var(--black-3);
    text-transform: uppercase;
    font-size: 22px;
    font-weight: 600;
    line-height: 120%;

    &--green {
      background: linear-gradient(223deg, #74D628 0%, #209540 100%);
      color: var(--white);
    }
  }
}
</style>
