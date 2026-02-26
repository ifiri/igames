<script setup lang="ts">
import { Icon, TabsFlat, useI18n, useState } from '@modules/games/tower/tower.dependencies'
import { Carousel, Slide } from 'vue3-carousel'
import 'vue3-carousel/dist/carousel.css'

const emit = defineEmits(['close'])
const { t, locale } = useI18n()
const [tabId, setTabId] = useState<'howPlay' | 'rules'>('howPlay')
const [banner, setBanner] = useState<number>(0)

const onClose = () => emit('close')
function onButtonClick() {
  if (banner.value < 2)
    setBanner(banner.value + 1)
  else
    onClose()
}

const texts: Record<number, string> = {
  0: t('tower.rules.first'),
  1: t('tower.rules.second'),
  2: t('tower.rules.third'),
}
const tabs = [
  {
    id: 'howPlay',
    name: t('tower.rules.how'),
  },
  {
    id: 'rules',
    name: t('tower.rules.rules'),
  },

]
</script>

<template>
  <div class="modal_content rules">
    <div class="header">
      <h2 class="header__title">
        {{ t('tower.rules.rules_title') }}
      </h2>

      <Icon name="close" class="header__close-icon" @click="onClose" />
    </div>

    <div class="rules-mobile">
      <p class="rules-content__text">
        {{ t('tower.settings_fair.desc2') }}
      </p>

      <div class="rules-banner-wrap">
        <img alt="" class="rules__banner" :src="`/img/tower/rules/1-${locale}.svg`">

        <p>{{ t('tower.rules.banner1') }}</p>
      </div>

      <div class="rules-banner-wrap">
        <img alt="" class="rules__banner" src="/img/tower/rules/2.svg">

        <p>{{ t('tower.rules.banner2') }}</p>
      </div>

      <div class="rules-banner-wrap">
        <img alt="" class="rules__banner" :src="`/img/tower/rules/3-${locale}.svg`">

        <p>{{ t('tower.rules.banner3') }}</p>
      </div>

      <p class="rules-content__text">
        {{ t('tower.rules.warning') }}
      </p>

      <h3 class="rules-content__title">
        {{ t('tower.rules.howPlay') }}
      </h3>

      <ul class="rules-content__list">
        <li class="rules-content__text">
          {{ t('tower.rules.text1') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.text2') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.text3') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.text4') }}
        </li>
      </ul>

      <h3 class="rules-content__title">
        {{ t('tower.rules.autobet.title') }}
      </h3>

      <ul class="rules-content__list">
        <li class="rules-content__text">
          {{ t('tower.rules.autobet.text1') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.autobet.text2') }}
        </li>
      </ul>

      <h3 class="rules-content__title">
        {{ t('tower.rules.ui.title') }}
      </h3>

      <ul class="rules-content__list">
        <li class="rules-content__text">
          {{ t('tower.rules.ui.text1') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.ui.text2') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.ui.text3') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.ui.text4') }}
        </li>
      </ul>

      <h3 class="rules-content__title">
        {{ t('tower.rules.tech.title') }}
      </h3>

      <ul class="rules-content__list">
        <li class="rules-content__text">
          {{ t('tower.rules.tech.text1') }}
        </li>

        <li class="rules-content__text">
          {{ t('tower.rules.tech.text2') }}
        </li>
      </ul>
    </div>

    <div class="rules-desktop">
      <TabsFlat :tabs="tabs" :current-id="tabId" class="rules__tabs" @change="setTabId" />

      <template v-if="tabId === 'howPlay'">
        <Carousel v-model="banner">
          <Slide :key="10">
            <div class="rules-banner-wrap">
              <img alt="" class="rules__banner" :src="`/img/tower/rules/1-${locale}.svg`">
            </div>
          </Slide>

          <Slide :key="2">
            <img alt="" class="rules__banner" src="/img/tower/rules/2.svg">
          </Slide>

          <Slide :key="3">
            <div class="rules-banner-wrap">
              <img alt="" class="rules__banner" :src="`/img/tower/rules/3-${locale}.svg`">
            </div>
          </Slide>
        </Carousel>

        <div class="rules-dots">
          <div v-for="index in 3" :key="`dots-${index}`" class="rules__dot" :class="{ active: index - 1 === banner }" />
        </div>

        <p class="rules__text">
          {{ texts[banner] }}
        </p>

        <button class="btn-primary" @click="onButtonClick">
          {{ banner !== 2 ? t('tower.rules.next') : t('tower.rules.startPlay') }}
        </button>
      </template>

      <template v-else>
        <div class="rules-content">
          <h3 class="rules-content__title">
            {{ t('tower.rules.tech.title') }}
          </h3>

          <ul class="rules-content__list">
            <li class="rules-content__text">
              {{ t('tower.rules.tech.text1') }}
            </li>

            <li class="rules-content__text">
              {{ t('tower.rules.tech.text2') }}
            </li>
          </ul>

          <h3 class="rules-content__title">
            {{ t('tower.rules.ui.title') }}
          </h3>

          <ul class="rules-content__list">
            <li class="rules-content__text">
              {{ t('tower.rules.ui.text1') }}
            </li>

            <li class="rules-content__text">
              {{ t('tower.rules.ui.text2') }}
            </li>

            <li class="rules-content__text">
              {{ t('tower.rules.ui.text3') }}
            </li>

            <li class="rules-content__text">
              {{ t('tower.rules.ui.text4') }}
            </li>
          </ul>
        </div>

        <button class="btn-primary" @click="onClose">
          {{ t('tower.rules.next') }}
        </button>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
.rules {
  border-radius: 12px;
  background: var(--gray-4);
  max-width: 379px;
  max-height: 600px;

  @include _600 {
    max-height: 90vh;
  }

  &-mobile {
    display: none;
    @include _600 {
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
  }
  &-desktop {
    display: flex;
    flex-direction: column;
    gap: 20px;
    overflow: hidden;
    @include _600 {
      display: none;
    }
  }

  &-content {
    overflow-y: auto;
    padding-right: 10px;

    &__list {
      list-style: disc;
      padding-left: 16px;
      color: white;
    }

    &__title {
      color: var(--white);
      font-size: 16px;
      font-style: normal;
      font-weight: 700;
      line-height: 160%;
    }
    &__text {
      color: var(--white);
      font-size: 14px;
      font-style: normal;
      font-weight: 400;
      line-height: 170%;
    }
  }

  & .btn-primary {
    min-height: 50px;
    &:hover::before {
      opacity: 0 !important;
    }
  }

  &__tabs {
    background: var(--gray-5);
  }

  &-banner-wrap {
    border-radius: 12px;
    background: var(--black);
    padding: 20px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
    gap: 12px;

    & > p {
      white-space: pre-line;
      color: var(--white);
      text-align: center;
      font-size: 14px;
      font-style: normal;
      font-weight: 700;
      line-height: 22px;
    }
  }
  &__banner {
    //height: 147px;
    width: 100%;
    max-width: 339px;
  }

  &__text {
    color: var(--white);
    font-size: 14px;
    font-style: normal;
    font-weight: 500;
    line-height: 22px;
  }

  &-dots {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
  }
  &__dot {
    width: 8px;
    height: 8px;
    border-radius: 8px;
    background: var(--gray-2);

    &.active {
      background: linear-gradient(210deg, #F6E444 0%, #FFBB36 100%);
    }
  }
}

.header {
  display: flex;
  justify-content: space-between;
  gap: 8px;

  &__title {
    color: #FFF;
    font-size: 20px;
    font-style: normal;
    font-weight: 700;
    line-height: 20px;
  }

  &__close-icon {
    width: 22px;
    height: 22px;
    cursor: pointer;
    &:hover {
      color: var(--yellow);
    }
  }
}
</style>
