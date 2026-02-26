<script setup lang="ts">
import { Icon, useI18n, useLocalePath, useModalLayer, vOnClickOutside } from '@modules/games/tower/tower.dependencies'

interface Props {
  sound: boolean
  volume: number
  open: boolean
}

const props = defineProps<Props>()
const emit = defineEmits(['changeSound', 'close', 'changeVolume', 'openSettingsFair'])
const i18n = useI18n()
const modalLayer = useModalLayer()
const onChangeSound = () => emit('changeSound', !props.sound)
function onInputVolume(event: Event & { target: any }) {
  const value = event.target?.value || '0'

  emit('changeVolume', Number(value))
}
const onClose = () => emit('close')

const localePath = useLocalePath()

function onRulesClick() {
  modalLayer.show('games_tower_rules')
}
function onCheckFairClick() {
  modalLayer.show('crash_faq_fair')
}
function onChangeCliendSeed() {
  emit('openSettingsFair')
}
</script>

<template>
  <div v-on-click-outside="onClose" class="gt-menu " :class="{ 'gt-menu--open': open }">
    <div class="gt-menu-wrap">
      <button class="gt-menu__item" @click.exact.stop="onChangeSound">
        <Icon name="sound-on" />

        <span>
          {{ i18n.t('airblast.game.sound') }}
        </span>

        <input
          id="sounds"
          :checked="sound"
          class="switcher dark"
          name="username"
          placeholder="username"
          type="checkbox"
          @change="onChangeSound"
        >

        <label for="sounds" class="gt-menu__switcher" />
      </button>

      <div class="gt-menu__item gt-menu__item--slider">
        <Icon name="sound-off" />

        <input
          :value="volume"
          type="range"
          min="0"
          max="100"
          class="gt-menu__slider"
          :style="`background-size: ${volume}% 100% !important`"
          @input="onInputVolume"
        >

        <Icon name="sound-on" />
      </div>

      <button class="gt-menu__item" @click="onCheckFairClick">
        <Icon name="security" />

        <span>
          {{ i18n.t('airblast.game.check') }}
        </span>
      </button>

      <button class="gt-menu__item gt-menu__item--mobile" @click="onChangeCliendSeed">
        <Icon name="shield_lock" />

        <span>
          {{ i18n.t('airblast.settings_fair.settings') }}
        </span>
      </button>

      <button class="gt-menu__item" @click="onRulesClick">
        <Icon name="list" />

        <span>
          {{ i18n.t('airblast.game.rules') }}
        </span>
      </button>

      <RouterLink :to="localePath('/tower/history')" class="gt-menu__item">
        <Icon name="clock" />

        <span>
          {{ i18n.t('airblast.game.gamesHistory') }}
        </span>
      </RouterLink>
    </div>
  </div>
</template>

<style scoped lang="scss">
.gt-menu {
  position: absolute;
  z-index: 150;
  right: 0;
  top: 0;
  transform: translateX(100%);
  transition: .3s;
  border-radius: 0 $radius;
  overflow: hidden;

  &--open {
    transform: unset;
  }

  &__slider {
    -webkit-appearance: none;
    width: 100%;
    height: 8px;
    border-radius: 25px;
    background-color: var(--black) !important;
    background-image: linear-gradient(#f6e444, #f6e444) !important;
    background-repeat: no-repeat !important;
    outline: none !important;
    border: none !important;

    &::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 16px;
      height: 16px;
      border-radius: 22px;
      background: var(--yellow);
      box-shadow: 0 0 6px 0 rgba(0, 0, 0, 0.25);
      cursor: pointer;
    }
    &::-moz-range-thumb {
      -webkit-appearance: none;
      width: 16px;
      height: 16px;
      border-radius: 22px;
      background: var(--yellow);
      box-shadow: 0 0 6px 0 rgba(0, 0, 0, 0.25);
      cursor: pointer;
    }

    &::-webkit-slider-runnable-track, &::-moz-range-track, &::-ms-track {
      -webkit-appearance: none;
      box-shadow: none;
      border: none;
      background: transparent  !important;
    }
  }

  &__switcher {
    margin-left: auto;
  }

  &__item {
    display: flex;
    align-items: center;
    padding: 16px 20px;
    justify-content: flex-start;
    gap: 12px;
    width: 100%;
    font-weight: 400;
    font-size: 14px;
    line-height: 14px;
    transition: all .3s ease;
    background: var(--gray-5);
    cursor: pointer;

    @include _600 {
      padding: 12px;
    }

    &--slider {
      &:hover {
        color: inherit !important;
      }
    }

    & span {
      color: var(--white);
      transition: .3s;
    }

    &:hover {
      color: var(--yellow);

      & span {
        color: var(--yellow);
      }
    }

    &:not(:first-child) {
      border-top: 1px solid var(--black-2);
    }

    &--mobile {
      display: none;
      @include _1023 {
        display: flex;
      }
    }
  }

  &-wrap {
    display: flex;
    flex-direction: column;
  }
}
</style>
