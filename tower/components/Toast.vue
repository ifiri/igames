<script setup lang="ts">
interface Props {
  type: 'info' | 'success' | 'error'
  title: string
  text: string
}

defineProps<Props>()
</script>

<template>
  <div class="Vue-Toastification__toast">
    <div
      :class="[$style.root, {
        'Vue-Toastification__toast-body--info': type === 'info',
        'Vue-Toastification__toast-body--success': type === 'success',
        'Vue-Toastification__toast-body--error': type === 'error',
      }]"
      class="Vue-Toastification__toast-body"
    >
      <div class="text-14 py-2 pr-1 ">
        <p class="font-700 mb-1.5" :class="{ green: type === 'success', red: type === 'error' }">
          {{ title }}
        </p>

        <p>
          {{ text }}
        </p>
      </div>
    </div>
  </div>
</template>

<style lang="scss" module>
.root {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>
