<script setup lang="ts">
import { Door, Fire, Loader, Menu, WinScreen } from '@modules/games/tower/components'
import {
  Icon,
  computed,
  getRandomNumber,
  useElementSize,
  useModalLayer,
  useState,
  useUserStore,
  useWindowSize,
} from '@modules/games/tower/tower.dependencies'
import type { Level } from '@modules/games/tower/tower.types'
import { LevelConfig } from '@modules/games/tower/tower.config'

interface Props {
  sound: boolean
  complexity: string
  menu: boolean
  volume: number
  lost: boolean
  loading: boolean
  progress: number
  cashout: boolean
  win: boolean
  levels: Level[]
  currentLevel: Level | undefined
}

const props = defineProps<Props>()
const emit = defineEmits(['changeSound', 'changeMenu', 'openDoor', 'changeVolume', 'loadDoor'])
const modalLayer = useModalLayer()
const userStore = useUserStore()
const [gameFieldRef] = useState<any>(null)
const [gameDoorsRef] = useState<any>(null)
const gameElementSize = useElementSize(gameFieldRef)
const doorElementSize = useElementSize(computed(() => gameDoorsRef.value?.at(0)))
const windowSize = useWindowSize()

const onChangeSound = (value: boolean) => emit('changeSound', value)
const onChangeVolume = (value: boolean) => emit('changeVolume', value)
const onChangeMenu = (value: boolean) => emit('changeMenu', value)
function onOpenDoor(idx: number) {
  emit('openDoor', idx)
}
function onChangeClientSeed() {
  modalLayer.show('crash_settings_fair', { serverSeed: 'server seed', nextSeed: 'next server seed' })
}

function getTranslate(id: number) {
  if (Number(props.currentLevel?.id || 1) >= 6) {
    if (id === 6)
      return 'transform: translateY(0%)'

    if (id === 7)
      return 'transform: translateY(-100%)'

    if (id === 8)
      return 'transform: translateY(-200%)'
  }

  return `transform: translateY(${(id - (props.currentLevel?.id || 1)) * -100}%)`
}

const scaleX = computed<number>(() => {
  if (windowSize.width.value < 500)
    return 565 / gameElementSize.width.value

  return 1
})

const heightStyle = computed<string>(() => {
  if (windowSize.width.value < 500)
    return `height: ${520 / scaleX.value}px;`

  return ''
})
const clientSeed = computed<string>(() => {
  const user: any = userStore.user

  return user.userSeed?.clientSeed || ''
})
const isFlagShow = computed(() => {
  const doorsCount = LevelConfig.find(item => item.id === props.complexity)?.max || 4
  const needOnlyDoors = Math.floor((doorElementSize.width.value * doorsCount) + 2)
  const gameFieldWidth = gameElementSize.width.value
  const needWithFlag = 1.17
  const freeSpace = gameFieldWidth - (needOnlyDoors * needWithFlag)

  return freeSpace > 0
})
function onLoadDoor() {
  emit('loadDoor')
}
const sceneMap = computed<Array<string>>(() => {
  return Array.from({ length: props.levels?.at(0)?.doorsCount || 4 }, (_, index) => index + 1).join('.fire.').split('.')
})
const sceneFireItemsMap = computed<Array<Array<Array<{ styles: string }>>>>(() => {
  const getStyles = (index: number, translate = '-50%') => `background-image: url("/img/tower/decal/item${((index + 1) % 21) + 1}.svg"); transform: translateX(calc(${translate} + ${getRandomNumber(-20, 20)}px))`
  const getStylesMedium = (index: number, translate = '-90%') => `background-repeat: no-repeat;height: 100%; background-image: url("/img/tower/decal/item-medium-${((index + 1) % 3) + 1}.svg"); transform: translateX(calc(${translate} + ${getRandomNumber(-5, 5)}px))`
  const generateItemsForLevel = (index: number) => {
    const list = props.complexity === 'medium'
      ? [
          [
            {
              styles: getStylesMedium(index, '-90%'),
            },
            {
              styles: getStylesMedium(index + 1, '10%'),
            },
          ],
        ]
      : [
          [
            {
              styles: getStyles(index),
            },
          ],
          [
            {
              styles: getStyles(index + 1),
            },
          ],
          [
            {
              styles: getStyles(index + 2),
            },
          ],
        ]

    if (['easy', 'hardcore'].includes(props.complexity)) {
      const exclude = getRandomNumber(0, 2)

      list.splice(exclude, 1, [{ styles: '' }])

      return list
    }

    return list
  }

  return Array.from({ length: 8 }).map((_, index) => generateItemsForLevel(index))
})
</script>

<template>
  <div ref="gameFieldRef" :style="heightStyle" class="root">
    <Menu
      :volume="volume"
      :open="menu"
      :sound="sound"
      @change-sound="onChangeSound"
      @close="onChangeMenu"
      @open-settings-fair="onChangeClientSeed"
      @change-volume="onChangeVolume"
    />

    <div v-if="userStore.isLogged" class="root__seed" @click="onChangeClientSeed">
      <Icon name="security" />

      <span>
        {{ clientSeed }}
      </span>
    </div>

    <Loader v-if="loading" :progress="progress" />

    <template v-else>
      <div class="root-field" :class="{ 'root-field--win': win }">
        <div
          v-for="(level, levelIndex) of levels"
          :key="`floor${level.id}`"
          class="root-level"
          :class="[`root-level--${level.id}`, { 'root-level--full': !isFlagShow }]"
          :style="getTranslate(level.id)"
        >
          <transition name="fade-reverse" appear>
            <div v-if="level.id !== currentLevel?.id" class="root-level__cover" />
          </transition>

          <div class="root-level__texture" :style="`background-image: url('/img/tower/level${level.id}-texture.svg');`" />

          <div class="root-level__shadow" :class="[level.id === currentLevel?.id && 'root-level__shadow--on']" />

          <div class="root-level__decal" :class="`root-level__decal--${((level.id - 1) % 3) + 1}${['medium', 'normal', 'hard'].includes(complexity) ? '--full' : ''}`" />

          <div v-if="['medium', 'normal', 'hard'].includes(complexity)" class="root-level-side" :style="`background-image: url('/img/tower/decal/side${((level.id) % 3) + 1}.svg')`" />

          <img :src="`/img/tower/level${level.id}-bg-light.svg`" class="root-level__bg-light">

          <div
            class="root-level-wrapper"
            :class="[currentLevel?.id === level.id && 'root-level-wrapper--active']"
          >
            <div class="root-level-flag" :class="[!isFlagShow && 'root-level-flag--hide']" />

            <template v-for="(sceneItem, idx) in sceneMap" :key="sceneItem + level.id">
              <div v-if="sceneItem === 'fire'" class="root-level-fire">
                <Fire
                  :serial="level.id % 4"
                  :order="level.id"
                  :current="currentLevel?.id"
                />

                <div
                  v-for="(item, idxLocal) in sceneFireItemsMap[levelIndex][(idx - 1) / 2]"
                  :key="`${level.id}${sceneItem + idx}${idxLocal}`"
                  class="root-level-fire__item"
                  :style="item.styles"
                />
              </div>

              <Door
                v-else
                ref="gameDoorsRef"
                :monster="level.monsterDoor?.includes(Number(sceneItem))"
                :lost="lost"
                :win="win"
                :cashout="cashout"
                :disabled="level.id !== currentLevel?.id"
                :complexity="complexity"
                :floor="level.id"
                class="root-level-door"
                @load="onLoadDoor"
                @open="() => onOpenDoor(Number(sceneItem))"
              />
            </template>
          </div>
        </div>
      </div>

      <WinScreen :active="win" />
    </template>
  </div>
</template>

<style scoped lang="scss">
.root {
  background: var(--dark);
  border-radius: $radius;
  height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  overflow: hidden;
  position: relative;

  @include _1900 {
    height: 550px;
  }

  // breakpoints
  @include _1600 {
    height: 490px;
  }

  @include _1399 {
    height: 450px;
  }

  @include _767 {
    height: 400px;
  }

  &__seed {
    position: absolute;
    top: 12px;
    right: 12px;
    z-index: 100;
    display: flex;
    padding: 8px;
    align-items: center;
    gap: 4px;
    border-radius: $radius;
    opacity: 0.8;
    background: var(--black);
    max-width: 170px;
    cursor: pointer;
    transition: .3s;
    color: var(--gray-2);
    font-size: 13px;
    font-weight: 400;
    line-height: 120%;

    & > span {
      overflow: hidden;
      text-overflow: ellipsis;
    }

    &:hover {
      color: var(--yellow);
    }

    @include _1023 {
      display: none;
    }
  }

  &-field {
    display: flex;
    flex-direction: column-reverse;

    height: 100%;
    width: 100%;

    overflow: hidden;
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    left: 0;

    transition: .3s;

    &--win {
      transform: translateY(100%);
    }
  }

  &-level {
    height: 33.3%;
    min-height: 33.3%;
    width: 100%;

    display: flex;
    align-items: flex-end;
    justify-content: flex-end;

    transition: .3s;
    background-size: auto 100%;
    background-repeat: no-repeat;
    background-position: left bottom;

    position: absolute;
    overflow: hidden;

    padding-left: 17%;

    &--full {
      padding-left: 0;
    }

    &-fire {
      height: 100%;
      width: 0;
      position: relative;

      &__item {
        position: absolute;
        bottom: 0;
        aspect-ratio: 0.78 / 1;
        height: 38%;
        z-index: 18;
        transform: translateX(calc(-50% + 20px));
        background-size: contain;

        &--first {
          transform: translateX(-150%);
        }

        &--second {
          transform: translateX(50%);
        }
      }
    }

    &-side {
      position: absolute;
      right: 0;
      top: 0;
      bottom: 0;
      width: 150px;
      z-index: 18;
      height: 100%;
      background-size: contain;
      background-repeat: no-repeat;
      background-position: right;
    }

    &__bg-light {
      position: absolute;
      top: 0;
      bottom: 0;
      height: 100%;
      left: 0;
      right: 0;
      object-fit: cover;
      z-index: -1;
    }

    &-flag {
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      height: 100%;
      width: 300px;
      background-repeat: no-repeat;
      background-position: left center;
      background-size: contain;
      transition: transform .3s;
      transform: translateX(0);

      &--hide {
        transform: translateX(-100%);
      }
    }

    &-wrapper {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: flex-end;
      justify-content: space-around;

      background-size: cover;
      background-position: center;
      background-repeat: no-repeat;
      background-image: unset;
    }

    &--1 {
      background-image: url('/img/tower/level1.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level1-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level1-light.svg')
        }
      }
    }
    &--2 {
      background-image: url('/img/tower/level2.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level2-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level2-light.svg')
        }
      }
    }
    &--3 {
      background-image: url('/img/tower/level3.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level3-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level3-light.svg')
        }
      }
    }
    &--4 {
      background-image: url('/img/tower/level4.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level4-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level4-light.svg')
        }
      }
    }
    &--5 {
      background-image: url('/img/tower/level5.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level5-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level5-light.svg')
        }
      }
    }
    &--6 {
      background-image: url('/img/tower/level6.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level6-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level6-light.svg')
        }
      }
    }
    &--7 {
      background-image: url('/img/tower/level7.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level7-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level7-light.svg')
        }
      }
    }
    &--8 {
      background-image: url('/img/tower/level8.svg');
      & .root-level {
        &-flag {
          background-image: url('/img/tower/level8-flag.svg')
        }
        &-wrapper--active {
          background-image: url('/img/tower/level8-light.svg')
        }
      }
    }

    &__cover {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.47);
      z-index: 70;
    }

    &__decal {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      background-size: cover;
      background-repeat: no-repeat;
      z-index: 0;

      &--1 {
        background-image: url('/img/tower/decal/1.svg');

        &--full {
          background-image: url('/img/tower/decal/1-full.svg');
        }
      }
      &--2 {
        background-image: url('/img/tower/decal/2.svg');

        &--full {
          background-image: url('/img/tower/decal/2-full.svg');
        }
      }
      &--3 {
        background-image: url('/img/tower/decal/3.svg');

        &--full {
          background-image: url('/img/tower/decal/3-full.svg');
        }
      }

    }

    &__texture {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      bottom: 0;
      background-size: cover;
      background-repeat: no-repeat;
    }

    &__shadow {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      height: 60px;
      background-image: url('/img/tower/level-shadow.svg');
      background-size: cover;
      background-repeat: no-repeat;
      z-index: 55;
      opacity: 0;
      transition: opacity .3s;

      &--on {
        opacity: 1;
      }
    }
  }
}
</style>
