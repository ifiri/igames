import { computed, reactive, useState, watch } from '@modules/games/tower/tower.dependencies'

interface Resource {
  src: string
  loaded: boolean
}

const SOUNDS_COUNT = 5
const DOORS_COUNT = 0
const RESOURCES = [
  '/img/tower/level1.svg',
  '/img/tower/level1-texture.svg',
  '/img/tower/level1-bg-light.svg',
  '/img/tower/level1-flag.svg',
  '/img/tower/level1-light.svg',
  '/img/tower/level2.svg',
  '/img/tower/level2-texture.svg',
  '/img/tower/level2-bg-light.svg',
  '/img/tower/level2-flag.svg',
  '/img/tower/level2-light.svg',
  '/img/tower/level3.svg',
  '/img/tower/level3-texture.svg',
  '/img/tower/level3-bg-light.svg',
  '/img/tower/level3-flag.svg',
  '/img/tower/level3-light.svg',
  '/img/tower/level4.svg',
  '/img/tower/level4-texture.svg',
  '/img/tower/level4-bg-light.svg',
  '/img/tower/level4-flag.svg',
  '/img/tower/level4-light.svg',
  '/img/tower/level5.svg',
  '/img/tower/level5-texture.svg',
  '/img/tower/level5-bg-light.svg',
  '/img/tower/level5-flag.svg',
  '/img/tower/level5-light.svg',
  '/img/tower/level6.svg',
  '/img/tower/level6-texture.svg',
  '/img/tower/level6-bg-light.svg',
  '/img/tower/level6-flag.svg',
  '/img/tower/level6-light.svg',
  '/img/tower/level7.svg',
  '/img/tower/level7-texture.svg',
  '/img/tower/level7-bg-light.svg',
  '/img/tower/level7-flag.svg',
  '/img/tower/level7-light.svg',
  '/img/tower/level8.svg',
  '/img/tower/level8-texture.svg',
  '/img/tower/level8-bg-light.svg',
  '/img/tower/level8-flag.svg',
  '/img/tower/level8-light.svg',
  '/img/tower/decal/1.svg',
  '/img/tower/decal/1-full.svg',
  '/img/tower/decal/2.svg',
  '/img/tower/decal/2-full.svg',
  '/img/tower/decal/3.svg',
  '/img/tower/decal/3-full.svg',
  '/img/tower/level-shadow.svg',
  '/img/tower/decal/side1.svg',
  '/img/tower/decal/side2.svg',
  '/img/tower/decal/side3.svg',
  '/img/tower/decal/item1.svg',
  '/img/tower/decal/item2.svg',
  '/img/tower/decal/item3.svg',
  '/img/tower/decal/item4.svg',
  '/img/tower/decal/item-medium-1.svg',
  '/img/tower/decal/item-medium-2.svg',
  '/img/tower/decal/item-medium-3.svg',
  '/img/tower/decal/item-medium-4.svg',
]

export function useResourceLoader() {
  const [doors, setDoors] = useState<number>(0)
  const [sounds, setSounds] = useState<number>(0)
  const [finalLoading, setFinalLoading] = useState<boolean>(true)
  const resources = reactive<Array<Resource>>(RESOURCES.map(src => ({ loaded: false, src })))

  const progress = computed<number>(() => {
    const total = (resources.length + SOUNDS_COUNT + DOORS_COUNT)
    const imageCount = resources.filter(resource => resource.loaded).length
    const soundCount = sounds.value
    const doorsCount = Math.min(doors.value, DOORS_COUNT)

    return ((imageCount + soundCount + doorsCount) / total) * 100
  })
  const loading = computed<boolean>(() => {
    return progress.value < 100
  })

  watch(() => loading.value, (newValue: boolean) => {
    if (!newValue)
      setTimeout(() => setFinalLoading(false), 100)
  })

  const addCount = () => setSounds(sounds.value + 1)
  const addDoor = () => {
    setDoors(doors.value + 1)
  }
  const startLoading = () => {
    resources.forEach((resource: Resource) => {
      const img = new Image()
      img.src = resource.src

      img.onload = function () {
        resource.loaded = true
      }
    })
  }

  return { addDoor, startLoading, loading: finalLoading, progress, setSounds, addCount }
}
