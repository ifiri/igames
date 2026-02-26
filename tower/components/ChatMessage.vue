<script setup lang="ts">
import { Icon, computed, getFormatBalance, useI18n, useUserStore } from '@modules/games/tower/tower.dependencies'
import type { MessageModel } from '@modules/games/tower/tower.dependencies'

interface Props {
  message: MessageModel
}
const props = defineProps<Props>()
const i18n = useI18n()
const userStore = useUserStore()

const info = computed(() => props.message.attachments?.at(0))
</script>

<template>
  <div class="gt-chat-message">
    <div class="gt-chat-message__row">
      <div class="gt-chat-message-user">
        <img
          class="gt-chat-message__avatar"
          :src="userStore.getUserAvatar(message?.user?.avatar)"
          alt="avatar_user"
        >

        <span class="gt-chat-message__name text-ellipsis overflow-hidden whitespace-nowrap" :class="{ special: info?.bet?.username }">{{ message?.user?.name }}</span>
      </div>

      <div v-if="info?.bet?.username" class="gt-chat-message-user">
        <img
          class="gt-chat-message__avatar"
          :src="userStore.getUserAvatar(`users/${info?.bet?.userId}/default-avatar.svg`)"
          alt="avatar_user"
        >

        <span class="gt-chat-message__name text-ellipsis overflow-hidden whitespace-nowrap" :class="{ special: info?.bet?.username }">{{ info?.bet?.username }}</span>
      </div>
    </div>

    <div class="gt-chat-message__row">
      <p class="gt-chat-message-game">
        <Icon name="tower" class="w-5 h-5" />

        Spooky tower
      </p>

      <p class="gt-chat-message__shared">
        {{ i18n.t('tower.message.shared') }}
      </p>
    </div>

    <div class="gt-chat-message-blocks">
      <div class="gt-chat-message__block">
        <h3>{{ i18n.t('tower.message.out') }}</h3>

        <p>x{{ getFormatBalance(Number(info?.bet?.claimCoefficient || 0), false) }}</p>
      </div>

      <div class="gt-chat-message__block">
        <h3>{{ i18n.t('tower.message.round') }}</h3>

        <p>x{{ getFormatBalance(Number(info?.bet?.finalCoefficient || 0), false) }}</p>
      </div>

      <div class="gt-chat-message__block">
        <h3>{{ i18n.t('tower.message.win') }}</h3>

        <p class="c-rub">
          {{ getFormatBalance((Number(info?.bet?.winAmount || 0))) }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.gt-chat-message {
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  border-radius: 12px;
  background: var(--gray-5);

  &-blocks {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }
  &__block {
    border-radius: 4px;
    background: var(--dark);
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 8px 12px;

    color: var(--yellow);

    &:first-child {
      color: #F6E444;
      width: calc(50% - 4px);
    }
    &:last-child {
      & > * {
        text-align: center;
      }
      width: 100%;
      color: var(--green-6);
    }
    &:nth-child(2) {
      width: calc(50% - 4px);
      color: var(--blue-4);
    }

    & h3 {
      color: inherit;
      font-size: 14px;
      font-style: normal;
      font-weight: 700;
      line-height: 14px;

    }

    & p {
      color: var(--white);
      font-size: 14px;
      font-style: normal;
      font-weight: 700;
      line-height: 14px;
    }
  }

  &__shared {
    color: var(--light);
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 18px;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    align-items: center;

    & > *:nth-child(2) {
      flex-direction: row-reverse;
    }
  }

  &__avatar {
    width: 24px;
    height: 24px;
    border-radius: $radius;
  }

  &-user {
    display: flex;
    align-items: center;
    gap: 8px;
    overflow: hidden;
  }

  &-game {
    display: flex;
    align-items: center;
    gap: 6px;

    color: var(--white);
    text-align: right;
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 18px;
  }

  &__name {
    color: var(--white);
    font-size: 14px;
    font-style: normal;
    font-weight: 700;
    line-height: 14px;

    &.special.ell {
      width: 80px;
    }
  }

}
</style>
