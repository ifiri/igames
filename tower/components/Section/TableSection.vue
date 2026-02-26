<script setup lang="ts">
import { TabsFlat, computed, useState, useUserStore } from '@modules/games/tower/tower.dependencies'
import { BetCard, GameDescription, MyBetsTable, TopBetsTable } from '@modules/games/tower/components'

interface Tab {
  id: 'top' | 'my' | 'desc'
  name: string
}

const [tabId, setTabId] = useState<Tab['id']>('top')
const userStore = useUserStore()

const tabs = computed<Tab[]>(() => {
  const list: Tab[] = [
    { name: 'tower.tabs.top', id: 'top' },
    { name: 'tower.tabs.my', id: 'my' },
    { name: 'tower.tabs.desc', id: 'desc' },
  ]
  const filterFunction = userStore.isLogged ? (list: Tab[]) => list : (list: Tab[]) => list.filter(item => item.id !== 'my')

  return filterFunction(list)
})
</script>

<template>
  <div class="root">
    <TabsFlat
      :tabs="tabs"
      :current-id="tabId"
      @change="setTabId"
    />

    <div>
      <template v-if="tabId === 'my'">
        <MyBetsTable class="root--hideMd" />

        <div class="root-cards root--showMd">
          <BetCard v-for="idx in 5" :key="`my-bet-card-${idx}`" />
        </div>
      </template>

      <template v-if="tabId === 'top'">
        <TopBetsTable class="root--hideMd" />

        <div class="root-cards root--showMd">
          <BetCard v-for="idx in 5" :key="`top-bet-card-${idx}`" />
        </div>
      </template>

      <GameDescription v-if="tabId === 'desc'" :rtp="97" :max-bet="10" :min-bet="1" :max-win="20" :max-coef="8" />
    </div>
  </div>
</template>

<style scoped lang="scss">
.root {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;

  background: var(--dark);
  border-radius: $radius;

  &-cards {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &--hideMd {
    @include _989 {
      display: none !important;
    }
  }

  &--showMd {
    display: none;
    @include _989 {
      display: flex;
    }
  }

}
</style>
