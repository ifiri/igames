export type { UserModule } from '@/types'

// modules
export { useUserStore } from '@modules/user'
export { useLayoutStore } from '@/store/Layout'
export { useWallets } from '@modules/wallet'
export type { MessageModel } from '@modules/chat'

export { Button, TabsFlat, AnimatedNumber, Paginate } from '@components/Interface'
export { Icon } from '@components/Icon'

export { useWindowSize, useElementSize, useFullscreen } from '@vueuse/core'

export * from '@composable/useState'
export * from '@composable/useCopy'
export * from '@composable/useToast'
export * from '@composable/useModal'

export { useI18n } from 'vue-i18n'

export { useLocalePath } from '@/plugins/i18n'

export { watch, computed, onMounted, ref, reactive, onBeforeUnmount, nextTick } from 'vue'

export { getFormatBalance, getRandomNumber, isSSR } from '@helpers/utils'

export { vMaska } from 'maska'
export { vOnClickOutside } from '@vueuse/components'
