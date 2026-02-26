<script setup lang="ts">
import {
  computed,
  getRandomNumber,
  isSSR,
  onBeforeUnmount,
  onMounted,
  reactive,
  useFullscreen,
  useI18n,
  useLayoutStore, useState, useSuccess, watch,
} from '@modules/games/tower/tower.dependencies'
import {
  BetSection,
  GameSection,
  HistorySection,
  LevelSection,
  TableSection,
} from '@modules/games/tower/components'
import type { Level } from '@modules/games/tower/tower.types'
import { LevelConfig } from '@modules/games/tower/tower.config'
import { useResourceLoader } from '@modules/games/tower/composable/useResourceLoader'

// sounds
import { Howl } from 'howler'
import { useVolume } from '@composable/useVolume'
import SoundBg from '../sounds/bg.mp3'
import SoundBet from '../sounds/bet.mp3'
import SoundDoor from '../sounds/door.mp3'
import SoundMonster from '../sounds/monster.mp3'
import SoundFinal from '../sounds/final.mp3'

const i18n = useI18n()
const resourceLoader = useResourceLoader()
const layoutStore = useLayoutStore()
const { volume, onChangeVolume, onBeforeUnmountDefault, onMountedSoundDefault, sound, setMute } = useVolume()
const [complexity, setComplexity] = useState<string>('easy')
const [menu, setMenu] = useState<boolean>(false)
const [level, setLevel] = useState<number>(0)
const [amount, setAmount] = useState<string>('')
const [lost, setLost] = useState<boolean>(false)
const [win, setWin] = useState<boolean>(false)
const [cashout, setCashout] = useState<boolean>(false)
const { isFullscreen, enter, exit } = useFullscreen()
const [openedDoors, setOpenedDoors] = useState<number[]>([])

const sounds = reactive({
  bg: new Howl({
    src: [SoundBg],
    preload: true,
    autoplay: true,
    loop: true,
    onload: resourceLoader.addCount,
    volume: 0.5 * (volume.value / 100),
  }),
  bet: new Howl({
    preload: true,
    onload: resourceLoader.addCount,
    src: [SoundBet],
  }),
  door: new Howl({
    preload: true,
    onload: resourceLoader.addCount,
    src: [SoundDoor],
    volume: 0.7 * (volume.value / 100),
  }),
  monster: new Howl({
    preload: true,
    onload: resourceLoader.addCount,
    src: [SoundMonster],
  }),
  final: new Howl({
    preload: true,
    onload: resourceLoader.addCount,
    src: [SoundFinal],
  }),
})

const partialLevels = computed<Array<Level>>(() => {
  return Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    sum: 0,
    monsterDoor: getMonsterDoors(complexity.value),
  }))
})
const levels = computed<Array<Level>>(() => partialLevels.value.map((item, i) => ({
  ...item,
  sum: Number(amount.value) * (i + 1),
  openedDoor: openedDoors.value[i] || 0,
  doorsCount: LevelConfig.find(item => item.id === complexity.value)?.max || 4,
})))

const currentLevel = computed<Level | undefined>(() => levels.value.find(item => item.id === level.value))

function setFullscreen(value: boolean) {
  return (value ? enter : exit)()
}
function getMonsterDoors(complexity: string) {
  const levelConfig = LevelConfig.find(item => item.id === complexity)

  const randomNumber = getRandomNumber(1, levelConfig?.max || 4)
  const map = Array.from({ length: levelConfig?.max || 4 }, (_, idx) => idx + 1)

  if (complexity === 'easy')
    return [randomNumber]
  else if (complexity === 'normal')
    return [randomNumber]
  else if (complexity === 'medium')
    return [randomNumber]
  else if (complexity === 'hard')
    return map.filter(item => item !== randomNumber)
  else if (complexity === 'hardcore')
    return map.filter(item => item !== randomNumber)
}

function onPlay() {
  setLost(false)
  setLevel(1)
  setWin(false)
  setCashout(false)
  setOpenedDoors([])
}
function onCashOut() {
  setCashout(true)
  setLevel(0)
  useSuccess(i18n.t('tower.toast.win', { amount: '123' }), { id: `tower.toast.win${123}` })
}
function setup() {
  if (!isSSR())
    resourceLoader.startLoading()
}
function openDoor(id: number) {
  sounds.door.play()
  const monsterDoor = currentLevel.value?.monsterDoor

  openedDoors.value[Number(currentLevel.value?.id || 1) - 1] = id

  setTimeout(() => {
    if (monsterDoor?.includes(id)) {
      setLost(true)
      setOpenedDoors([])
      sounds.monster.play()
    }
    else {
      if (level.value === 8) {
        sounds.final.play()
        setWin(true)
      }
      else { setLevel(level.value + 1) }
    }
  }, 300)
}

watch(() => complexity.value, () => {
  setLost(false)
  setWin(false)
  setLevel(0)
  setOpenedDoors([])
})

onMounted(() => {
  layoutStore.setGameOneSidebarMax(1600)
  onMountedSoundDefault()
})
onBeforeUnmount(() => {
  layoutStore.setGameOneSidebarMax(-1)
  onBeforeUnmountDefault()
})
setup()
</script>

<template>
  <div class="container gt" :class="[isFullscreen && 'gt--fullscreen']">
    <div class="app_content gt-layout">
      <HistorySection
        class="gt--hideDesktop"
        :menu="menu"
        :fullscreen="!!isFullscreen"
        :sound="sound"
        @change-sound="setMute"
        @change-menu="setMenu"
        @change-fullscreen="setFullscreen"
      />

      <div class="gt-layout-game">
        <div class="gt-layout-game-levels">
          <LevelSection
            :win="win"
            :lost="lost"
            :levels="levels"
            :complexity="complexity"
            :current-level="level"
            :mobile="layoutStore.windowSize.width < 1024"
          />

          <BetSection
            class="gt--showDesktop-spec gt--hide"
            :amount="amount"
            :level="level"
            :current-level="currentLevel"
            :complexity="complexity"
            :lost="lost"
            :fullscreen="!!isFullscreen"
            :win="win"
            @input="setAmount"
            @change-complexity="setComplexity"
            @play="onPlay"
            @cashout="onCashOut"
          />
        </div>

        <div class="gt-layout-game-field">
          <HistorySection
            class="gt--showDesktop gt--hide"
            :menu="menu"
            :fullscreen="!!isFullscreen"
            :sound="sound"
            @change-sound="setMute"
            @change-menu="setMenu"
            @change-fullscreen="setFullscreen"
          />

          <GameSection
            :levels="levels"
            :menu="menu"
            :lost="lost"
            :volume="volume"
            :win="win"
            :progress="resourceLoader.progress.value"
            :loading="resourceLoader.loading.value"
            :cashout="cashout"
            :current-level="currentLevel"
            :sound="sound"
            :complexity="complexity"
            @change-sound="setMute"
            @change-menu="setMenu"
            @open-door="openDoor"
            @load-door="resourceLoader.addDoor"
            @change-volume="onChangeVolume"
          />
        </div>
      </div>

      <BetSection
        class="gt--hideDesktop-spec "
        :amount="amount"
        :level="level"
        :current-level="currentLevel"
        :complexity="complexity"
        :lost="lost"
        :win="win"
        @input="setAmount"
        @change-complexity="setComplexity"
        @play="onPlay"
        @cashout="onCashOut"
      />

      <TableSection v-if="!isFullscreen" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.gt {
  font-family: Roboto, 'PT Sans', sans-serif;

  &--hide {
    display: none;
  }

  &-layout {
    display: flex;
    flex-direction: column;
    gap: var(--padding);

    @include _767 {
      gap: 12px;
    }

    &-game {
      display: grid;
      grid-template-columns: 377px 1fr;
      align-items: stretch;
      width: 100%;
      gap: 20px;

      @include _1900 {
        grid-template-columns: 300px 1fr;
      }

      @include _1023 {
        grid-template-columns: 1fr;
      }

      @include _767 {
        gap: 12px;
      }

      &-field {
        overflow: hidden;
        display: flex;
        flex-direction: column;
        gap: 20px;
      }

      &-levels {
        display: flex;
        flex-direction: column;
        gap: 20px;
        align-items: stretch;
      }
    }
  }

  &--fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: var(--black);
    z-index: 5000;
    width: 100vw;
    max-width: 100vw !important;
    padding: 20px;

    & .gt--hideDesktop {
      display: none;

      @include _1023 {
        display: flex;
      }

      &-spec {
        display: none;

        @include _1399 {
          display: grid;
        }

        @include _768 {
          display: flex;
        }
      }
    }

    & .gt--showDesktop {
      display: flex;

      @include _1023 {
        display: none;
      }

      &-spec {
        display: grid;

        @include _1399 {
          display: none;
        }
      }
    }

    & .gt-layout {
      max-width: 1920px;
      margin: 0 auto;

      &-game {
        height: calc(100vh - 40px);

        grid-template-columns: 377px 1fr;

        @include _1399 {
          height: calc(100vh - 150px);
          grid-template-columns: 300px 1fr;
        }

        @include _1023 {
          display: flex;
          flex-direction: column;
          height: calc(100vh - 200px);
        }

        @include _768 {
          height: calc(100vh - 310px);
        }

        & > div:first-child {
          @include _1023 {
            height: fit-content;
          }
        }
        & > div:nth-child(2n) {
          height: 100%;
          & > div:nth-child(2n) {
            height: 100%;
            min-height: 550px;

            @include _1399 {
              min-height: 450px;
            }

            @include _1023 {
              min-height: 300px;
            }
          }
        }
      }
    }
  }
}
</style>
