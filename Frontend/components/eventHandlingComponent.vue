<template>
  <div
    v-if="visible"
    :class="[
      'mb-6 rounded-lg p-4 border',
      typeClasses.bg,
      typeClasses.border,
      typeClasses.text
    ]"
  >
    <div class="flex">
      <!-- Icon -->
      <div class="flex-shrink-0">
        <component :is="iconComponent" :class="['h-5 w-5', typeClasses.icon]" />
      </div>
      
      <!-- Content -->
      <div class="mr-3 flex-1">
        <h3 v-if="title" :class="['text-sm font-medium', typeClasses.title]">
          {{ title }}
        </h3>
        <p :class="['text-sm', title ? 'mt-1' : '', typeClasses.message]">
          {{ message }}
        </p>
        <div v-if="$slots.default" :class="title || message ? 'mt-2' : ''">
          <slot />
        </div>
      </div>
      
      <!-- Close Button -->
      <div v-if="dismissible" class="flex-shrink-0 mr-3">
        <button
          type="button"
          :class="['inline-flex rounded-md p-1.5 focus:outline-none focus:ring-2 focus:ring-offset-2', typeClasses.closeButton]"
          @click="handleDismiss"
        >
          <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path
              fill-rule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, h, ref } from 'vue'

type AlertType = 'success' | 'error' | 'warning' | 'info'

interface Props {
  type?: AlertType
  message: string
  title?: string
  dismissible?: boolean
  autoClose?: number // Auto close after milliseconds (0 = disabled)
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  dismissible: false,
  autoClose: 0,
})

const emit = defineEmits<{
  dismiss: []
  close: []
}>()

const visible = ref(true)

const typeClasses = computed(() => {
  const classes = {
    success: {
      bg: 'bg-success-50',
      border: 'border-success-200',
      text: 'text-success-800',
      icon: 'text-success-400',
      title: 'text-success-800',
      message: 'text-success-700',
      closeButton: 'text-success-500 hover:bg-success-100 focus:ring-success-500',
    },
    error: {
      bg: 'bg-danger-50',
      border: 'border-danger-200',
      text: 'text-danger-800',
      icon: 'text-danger-400',
      title: 'text-danger-800',
      message: 'text-danger-700',
      closeButton: 'text-danger-500 hover:bg-danger-100 focus:ring-danger-500',
    },
    warning: {
      bg: 'bg-warning-50',
      border: 'border-warning-200',
      text: 'text-warning-800',
      icon: 'text-warning-400',
      title: 'text-warning-800',
      message: 'text-warning-700',
      closeButton: 'text-warning-500 hover:bg-warning-100 focus:ring-warning-500',
    },
    info: {
      bg: 'bg-primary-50',
      border: 'border-primary-200',
      text: 'text-primary-800',
      icon: 'text-primary-400',
      title: 'text-primary-800',
      message: 'text-primary-700',
      closeButton: 'text-primary-500 hover:bg-primary-100 focus:ring-primary-500',
    },
  }
  return classes[props.type]
})

const iconComponent = computed(() => {
  const icons = {
    success: () => h('svg', {
      class: 'h-5 w-5',
      viewBox: '0 0 20 20',
      fill: 'currentColor'
    }, [
      h('path', {
        'fill-rule': 'evenodd',
        d: 'M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z',
        'clip-rule': 'evenodd'
      })
    ]),
    error: () => h('svg', {
      class: 'h-5 w-5',
      viewBox: '0 0 20 20',
      fill: 'currentColor'
    }, [
      h('path', {
        'fill-rule': 'evenodd',
        d: 'M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z',
        'clip-rule': 'evenodd'
      })
    ]),
    warning: () => h('svg', {
      class: 'h-5 w-5',
      viewBox: '0 0 20 20',
      fill: 'currentColor'
    }, [
      h('path', {
        'fill-rule': 'evenodd',
        d: 'M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z',
        'clip-rule': 'evenodd'
      })
    ]),
    info: () => h('svg', {
      class: 'h-5 w-5',
      viewBox: '0 0 20 20',
      fill: 'currentColor'
    }, [
      h('path', {
        'fill-rule': 'evenodd',
        d: 'M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z',
        'clip-rule': 'evenodd'
      })
    ]),
  }
  return icons[props.type]
})

let autoCloseTimer: NodeJS.Timeout | null = null

if (props.autoClose > 0) {
  autoCloseTimer = setTimeout(() => {
    handleDismiss()
  }, props.autoClose)
}

function handleDismiss() {
  visible.value = false
  if (autoCloseTimer) {
    clearTimeout(autoCloseTimer)
    autoCloseTimer = null
  }
  emit('dismiss')
  emit('close')
}
</script>

