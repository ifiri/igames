<script setup lang="ts">
import { LevelConfig } from '@modules/games/tower/tower.config'
import { Button, computed, useI18n, useState, vOnClickOutside } from '../tower.dependencies'
import Doors from './ComplexitySelectorDoors.vue'

interface Props {
  complexity: string
  disabled?: boolean
}
interface Level {
  id: string
  src: string
  title: string
  min: number
  max: number
}

const props = defineProps<Props>()
const emit = defineEmits(['change'])
const i18n = useI18n()
const [rootRef] = useState<any>(null)
const [open, setOpen] = useState<boolean>(false)

function onChange(id: string) {
  emit('change', id)
  setOpen(false)
}

const selectedLevel = computed<Level | undefined>(() => {
  return LevelConfig.find(item => props.complexity === item.id)
})
</script>

<template>
  <div ref="rootRef" v-on-click-outside="() => setOpen(false)" class="root">
    <div class="root__header">
      <div class="root__item">
        <div class="root__complexity text-ellipsis overflow-hidden whitespace-nowrap">
          <img :src="selectedLevel?.src || ''">

          <span class="white text-ellipsis overflow-hidden whitespace-nowrap">
            {{ i18n.t(selectedLevel?.title || '') }}
          </span>
        </div>

        <Doors :total="selectedLevel?.max || 4" :monsters="Number(selectedLevel?.max || 4) - Number(selectedLevel?.min || 1)" />
      </div>

      <Button :disabled="disabled" size="sm" @click="() => setOpen(true)">
        {{ i18n.t('tower.complexitySelector.change') }}
      </Button>
    </div>

    <transition name="fade">
      <div v-if="open" class="root-body">
        <p class="root-body__header">
          {{ i18n.t('tower.complexitySelector.select') }}
        </p>

        <div class="root-body__wrapper">
          <div v-for="levelLocal of LevelConfig" :key="levelLocal.id" class="root-body__item" @click="() => onChange(levelLocal.id)">
            <div class="root__item" :class="[levelLocal.id === selectedLevel?.id && 'root-body__item--selected']">
              <div class="root__complexity text-ellipsis overflow-hidden whitespace-nowrap">
                <img :src="levelLocal.src">

                <span class="white text-ellipsis overflow-hidden whitespace-nowrap">
                  {{ i18n.t(levelLocal.title) }}
                </span>
              </div>

              <Doors :total="levelLocal.max" :monsters="levelLocal.max - levelLocal.min" />
            </div>
          </div>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped lang="scss">
.root {
  position: relative;

  &-body {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 50;

    overflow: hidden;
    display: flex;
    flex-direction: column;
    border-radius: $radius;
    background: var(--black);

    font-size: 16px;
    font-weight: 600;
    line-height: 120%;

    &__header {
      padding: 20px 12px;
      color: var(--white);
      font-size: 16px;
      font-weight: 600;
      line-height: 120%;
    }

    &__wrapper {
      display: flex;
      flex-direction: column-reverse;
    }

    &__item {
      display: flex;
      align-items: center;
      padding: 0 12px;
      height: 64px;
      cursor: pointer;
      transition: background .1s;

      &--selected {
        color: var(--yellow) !important;
      }

      &:hover {
        background: #15191C;
      }
    }
  }

  &__desc {
    font-size: 14px;
    white-space: nowrap;
  }

  &__complexity {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    width: 100%;

    font-size: 16px;
    font-weight: 600;
    line-height: 120%;
    color: #576774;
  }

  &__header {
    height: 64px;
    padding: 0 12px;
    border-radius: $radius;
    background: var(--black);

    display: flex;
    gap: 12px;
    align-items: center;
  }
}
</style>
