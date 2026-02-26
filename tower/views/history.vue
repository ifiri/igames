<script lang="ts" setup>
import { Win } from '@modules/games/tower/components'
import { Icon, Paginate, getFormatBalance, useCopy, useI18n } from '@modules/games/tower/tower.dependencies'

const i18n = useI18n()

const onCopy = useCopy()

function onCopyId(value: string) {
  onCopy(value)
}

function isToday(date?: string) {
  const localDate = new Date(date || '')
  const localDateDay = localDate.getDate()
  const today = new Date().getDate()

  return localDateDay === today
}
function formatDate(date?: string) {
  const localDate = new Date(date || '')

  if (isToday(date))
    return localDate.toLocaleTimeString(i18n.locale.value || 'ru')
  else
    return localDate.toLocaleString(i18n.locale.value || 'ru').replace(',', ' ')
}
</script>

<template>
  <div class="container">
    <div class="app_content">
      <div class="game-history">
        <header class="header">
          <Icon name="tower" class="w-[18px] h-[18px] mr-3" />

          <h2 class="header__title">
            Tower
          </h2>

          <RouterLink to="/tower" class="header__back">
            <svg
              class="w-5 h-5"
              viewBox="0 0 20 11"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20 4.84628H2.56031L6.57268 0.924422L5.62692 0L0 5.5L5.62692 11L6.57268 10.0756L2.56023 6.15364H20V4.84628Z"
                fill="#576774"
              />
            </svg>

            {{ i18n.t('back') }}
          </RouterLink>
        </header>

        <div class="history-table">
          <div class="table">
            <div class="thead">
              <div class="tr">
                <div class="col id">
                  {{ i18n.t('round_id') }}
                </div>

                <div class="col date">
                  {{ i18n.t('date') }}
                </div>

                <div class="col amount whitespace-nowrap">
                  {{ i18n.t('bets') }}
                </div>

                <div class="col coeff">
                  {{ i18n.t('coeff') }}
                </div>

                <div class="col more" />
              </div>
            </div>

            <div class="tbody">
              <div v-for="round in 25 || []" :key="`round-history-${round}`" class="tr item">
                <div class="col id" @click="() => onCopyId(round.toString())">
                  <!--                  {{ `${round.id.slice(0, 8)}...` }} -->
                  {{ `5646747${round}` }}
                </div>

                <div class="col date">
                  {{ formatDate(new Date().toString()) }}
                </div>

                <div class="col amount whitespace-nowrap">
                  <span class="c-rub yellow">{{ getFormatBalance(Number(10000)) }}</span>
                </div>

                <div class="col coeff">
                  <Win :win="Number(2.30)" />
                </div>

                <div class="col more">
                  <button
                    class="more-btn"
                  >
                    <Icon name="security" />
                  </button>

                  <button
                    class="more-btn"
                  >
                    <Icon name="show" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <Paginate
          :last-page="15"
          :curr-page="2"
        />
      </div>
    </div>
  </div>
</template>

<style lang="scss">
.game-history {
  width: 100%;
  .table {
    border-radius: 0;
    .thead {
      border-radius: 0;
    }
    @include _760 {
      font-size: 12px;
    }

    .id {
      cursor: pointer;
      width: 100px;
      min-width: 100px;
      @include _1399 {
        width: 100px;
        min-width: 100px;
      }
      @include _760 {
        display: flex !important;
      }
    }

    .gain {
      width: 120px;
      min-width: 120px;
      @include _760 {
        width: 70px;
        min-width: 70px;
      }
    }

    .chance {
      width: 50px;
      min-width: 50px;
    }
    .date {
      width: 135px;
      min-width: 135px;
      white-space: nowrap;
      @include _760 {
        display: none;
      }
    }
    .coeff {
      width: 100px;
      min-width: 100px;

      & span {
        background: transparent !important;
      }

      @include _760 {
        width: 70px;
        min-width: 70px;
      }
    }
    .amount {
      width: 100px;
      min-width: 100px;
      @include _760 {
        width: 75px;
        min-width: 75px;
      }
    }

    .more {
      min-width: 80px;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 8px;
      &-btn {
        //width: 40px;
        //height: 40px;
        border: 1px solid var(--gray-3);
        border-radius: $radius;
        background-color: var(--black);
        transition: all 0.3s ease;

        width: 30px;
        height: 30px;
        svg {
        }
        &:hover {
          border: 1px solid var(--yellow);
          color: var(--yellow);
        }
        @include _760 {
        }
      }
    }
  }

  .header {
    display: flex;
    align-items: center;
    padding: 17px 14px;
    width: 100%;
    border-radius: $radius $radius 0px 0px;
    background-color: var(--black);

    &__svg {
      margin: 0 14px 0 0;
    }

    &__title {
      font-weight: 700;
      font-size: 14px;
      line-height: 14px;
      color: var(--white);

      span {
        color: var(--gray-2);
      }
    }

    &__back {
      display: flex;
      align-items: center;
      margin-left: auto;
      font-weight: 700;
      font-size: 14px;
      line-height: 14px;
      color: var(--gray-2);
      transition: all 0.3s ease;

      svg {
        margin: 0 12px 0 0;
        transition: all 0.3s ease;

        path {
          transition: all 0.3s ease;
        }
      }

      &:hover {
        color: var(--yellow);

        svg {
          transform: translateX(-5px);

          path {
            fill: var(--yellow);
          }
        }
      }
    }
  }
}
</style>
