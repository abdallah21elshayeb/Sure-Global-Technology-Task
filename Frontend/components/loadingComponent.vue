<template>
  <div
    :class="[
      'flex flex-col items-center justify-center',
      overlay ? 'fixed inset-0 bg-white bg-opacity-90 z-50' : '',
      fullScreen ? 'min-h-screen' : '',
      sizeClasses.container,
      customClass
    ]"
  >
    <!-- Logo -->
    <div :class="['mb-4 flex items-center justify-center', sizeClasses.logo]">
      <div class="relative" :style="{ width: sizeClasses.logoWidth, height: sizeClasses.logoHeight }">
        <!-- "sure" text with custom styling -->
        <div dir="ltr" class="flex items-center" :style="{ fontSize: sizeClasses.fontSize, fontFamily: 'sans-serif', fontWeight: 'bold' }">
          <span class="text-gray-800">s</span>
          <span class="text-gray-800">u</span>
          <span class="relative inline-block">
            <!-- 'r' with blue accent -->
            <span class="text-gray-800">r</span>
            <!-- Blue geometric accent overlay -->
            <svg
              class="absolute"
              :style="{ width: sizeClasses.accentWidth, height: sizeClasses.accentHeight, top: '-20%', right: '0', transform: 'translateX(50%)' }"
              viewBox="0 0 20 20"
            >
              <path
                d="M0 10 L10 0 L15 5 L5 15 Z"
                fill="#3B82F6"
              />
            </svg>
          </span>
          <span class="text-gray-800">e</span>
        </div>
      </div>
    </div>

    <!-- Spinner -->
    <div
      :class="[
        'animate-spin rounded-full border-b-2',
        sizeClasses.spinner,
        spinnerColor
      ]"
    ></div>

    <!-- Loading Text -->
    <p
      v-if="text"
      :class="[
        'mt-4 text-gray-600',
        sizeClasses.text
      ]"
    >
      {{ text }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

type LoadingSize = 'sm' | 'md' | 'lg' | 'xl'
type LoadingVariant = 'default' | 'primary' | 'success' | 'danger'

interface Props {
  size?: LoadingSize
  variant?: LoadingVariant
  text?: string
  overlay?: boolean
  fullScreen?: boolean
  customClass?: string
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  variant: 'default',
  text: '',
  overlay: false,
  fullScreen: false,
  class: '',
})

const sizeClasses = computed(() => {
  const sizes = {
    sm: {
      container: 'p-4',
      logo: '',
      logoWidth: '3rem',
      logoHeight: '1.5rem',
      fontSize: '1.5rem',
      accentWidth: '12px',
      accentHeight: '12px',
      spinner: 'w-6 h-6 border-2',
      text: 'text-sm',
    },
    md: {
      container: 'p-6',
      logo: '',
      logoWidth: '4rem',
      logoHeight: '2rem',
      fontSize: '2rem',
      accentWidth: '16px',
      accentHeight: '16px',
      spinner: 'w-8 h-8 border-2',
      text: 'text-base',
    },
    lg: {
      container: 'p-8',
      logo: '',
      logoWidth: '5rem',
      logoHeight: '2.5rem',
      fontSize: '2.5rem',
      accentWidth: '20px',
      accentHeight: '20px',
      spinner: 'w-12 h-12 border-3',
      text: 'text-lg',
    },
    xl: {
      container: 'p-12',
      logo: '',
      logoWidth: '6rem',
      logoHeight: '3rem',
      fontSize: '3rem',
      accentWidth: '24px',
      accentHeight: '24px',
      spinner: 'w-16 h-16 border-4',
      text: 'text-xl',
    },
  }
  return sizes[props.size]
})

const spinnerColor = computed(() => {
  const colors = {
    default: 'border-gray-600',
    primary: 'border-primary-600',
    success: 'border-success-600',
    danger: 'border-danger-600',
  }
  return colors[props.variant]
})
</script>

<style scoped>
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}
</style>

