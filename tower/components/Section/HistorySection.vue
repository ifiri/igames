<script setup lang="ts">
import { Win } from '@modules/games/tower/components'
import {
  Icon,
  computed,
  getFormatBalance,
  useModalLayer,
  useState,
  useUserStore,
  useWallets,
} from '@modules/games/tower/tower.dependencies'
import { getIconClassName } from '@helpers/currency'

interface Props {
  sound: boolean
  menu: boolean
  fullscreen: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['changeSound', 'changeMenu', 'changeFullscreen'])
const userStore = useUserStore()
const wallets = useWallets({
  enabled: computed(() => !!userStore.isLogged),
})
const modalLayer = useModalLayer()
const onChangeSound = () => emit('changeSound', !props.sound)
const onChangeMenu = (value: boolean) => emit('changeMenu', value)
const onSetFullscreen = (value: boolean) => emit('changeFullscreen', value)

const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false)

function onFaqClick() {
  modalLayer.show('crash_rules')
}
</script>

<template>
  <div class="root">
    <div class="root-history">
      <transition-group name="bet-history">
        <Win v-for="win of 42" :key="`tower-history-top-win-${win}`" :win="win" />
      </transition-group>
    </div>

    <transition name="fade">
      <div v-if="isHistoryOpen" class="root-history--open">
        <div class="root-history-wrap">
          <transition-group name="bet-history">
            <Win v-for="win of 42" :key="`tower-history-top-win-${win}`" :win="win" />
          </transition-group>
        </div>

        <button class="root-history__close" @click="() => setIsHistoryOpen(false)">
          <Icon name="close" />
        </button>
      </div>
    </transition>

    <div class="root-buttons">
      <button class="root__button" @click="() => setIsHistoryOpen(true)">
        <Icon name="history" />
      </button>

      <button v-if="fullscreen && userStore.isLogged" class="root__button">
        <Icon name="wallet" />

        <p class="white" :class="getIconClassName(wallets?.realWallet?.value?.currency?.name || 'RUB')">
          {{ getFormatBalance(Number(wallets?.realWallet?.value?.amount || 0)) }}
        </p>
      </button>

      <button class="root__button root__button--hide" @click="onFaqClick">
        <Icon name="faq" />
      </button>

      <button class="root__button root__button--hide" @click="onChangeSound">
        <Icon :name="`sound-${sound ? 'on' : 'off'}`" />
      </button>

      <button class="root__button root__button--hide" @click="() => onSetFullscreen(!fullscreen)">
        <Icon :name="`fullscreen-${!fullscreen ? 'on' : 'off'}`" />
      </button>

      <button v-if="!menu" class="root__button" @click="() => onChangeMenu(true)">
        <Icon name="gear" class="w-[22px] h-[22px]" />
      </button>

      <button v-else class="root__button" @click="() => onChangeMenu(false)">
        <Icon name="gear" class="w-[22px] h-[22px]" />
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.root {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 40px;

  position: relative;

  &-history {
    position: relative;
    display: flex;
    gap: 8px;
    width: 100%;
    align-items: center;
    overflow: hidden;

    &__close {
      border-radius: $radius;
      background: var(--dark);
      min-width: 32px;
      height: 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;

      &:hover {
        color: var(--yellow);
      }
    }

    &-wrap {
      display: grid;
      width: 100%;
      grid-template-columns: repeat(auto-fill,minmax(70px,1fr));
      column-gap: 4px;
      row-gap: 8px;
      max-height: 115px;
      overflow: hidden;
    }

    &--open {
      padding: 12px;
      border-radius: 6px;
      background: var(--gray-5);
      position: absolute;
      z-index: 150;
      top: 0;
      left: 0;
      right: 0;
      display: flex;
      justify-content: space-between;
      gap: 8px;
    }

    &:after {
      content: "";
      display: block;
      position: absolute;
      right: 0;
      top: -2px;
      bottom: -2px;
      width: 150px;
      background: linear-gradient(270deg, var(--black-2) 0%, rgba(5, 6, 7, 0) 100%);
    }
  }

  &-buttons {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  &__button {
    display: flex;
    gap: 8px;
    min-width: 32px;
    height: 32px;
    max-width: 32px;
    border-radius: $radius;
    background: var(--gray-5);

    &:hover {
      color: var(--yellow);
    }

    &--hide {
      @include _768 {
        display: none;
      }
    }
  }
}
</style>
