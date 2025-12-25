<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition name="fade">
      <div
        v-if="modelValue"
        class="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
        @click.self="handleCancel"
      >
        <!-- Modal -->
        <Transition name="scale">
          <div
            v-if="modelValue"
            class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <!-- Header -->
            <div class="flex items-center justify-between p-6 border-b border-gray-200">
              <div class="flex items-center gap-3">
                <!-- Icon -->
                <div
                  :class="[
                    'flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center',
                    iconClasses.bg,
                    iconClasses.text
                  ]"
                >
                  <component :is="iconComponent" class="h-5 w-5" />
                </div>
                <h3
                  id="modal-title"
                  class="text-lg font-semibold text-gray-900"
                >
                  {{ title }}
                </h3>
              </div>
              <button
                v-if="showCloseButton"
                type="button"
                @click="handleCancel"
                class="text-gray-400 hover:text-gray-600 transition-colors"
                aria-label="إغلاق"
              >
                <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Content -->
            <div class="p-6">
              <p class="text-sm text-gray-600 mb-4">
                {{ message }}
              </p>
              <div v-if="$slots.default" class="mt-4">
                <slot />
              </div>
            </div>

            <!-- Footer -->
            <div class="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
              <button
                type="button"
                @click="handleCancel"
                class="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors"
              >
                {{ cancelText }}
              </button>
              <button
                type="button"
                @click="handleConfirm"
                :class="[
                  'px-4 py-2 text-sm font-medium text-white rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors',
                  confirmButtonClasses.bg,
                  confirmButtonClasses.hover,
                  confirmButtonClasses.focus
                ]"
              >
                {{ confirmText }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed, h } from 'vue'

type ActionType = 'add' | 'edit' | 'delete' | 'warning' | 'info'

interface Props {
  modelValue: boolean
  type?: ActionType
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
  showCloseButton?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'warning',
  title: '',
  confirmText: 'تأكيد',
  cancelText: 'إلغاء',
  showCloseButton: true,
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: []
  cancel: []
}>()

const iconComponent = computed(() => {
  const icons = {
    add: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M12 4v16m8-8H4'
      })
    ]),
    edit: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z'
      })
    ]),
    delete: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
      })
    ]),
    warning: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z'
      })
    ]),
    info: () => h('svg', {
      class: 'h-5 w-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, [
      h('path', {
        'stroke-linecap': 'round',
        'stroke-linejoin': 'round',
        'stroke-width': '2',
        d: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
      })
    ]),
  }
  return icons[props.type]
})

const iconClasses = computed(() => {
  const classes = {
    add: {
      bg: 'bg-success-100',
      text: 'text-success-600',
    },
    edit: {
      bg: 'bg-primary-100',
      text: 'text-primary-600',
    },
    delete: {
      bg: 'bg-danger-100',
      text: 'text-danger-600',
    },
    warning: {
      bg: 'bg-warning-100',
      text: 'text-warning-600',
    },
    info: {
      bg: 'bg-primary-100',
      text: 'text-primary-600',
    },
  }
  return classes[props.type]
})

const confirmButtonClasses = computed(() => {
  const classes = {
    add: {
      bg: 'bg-success-600',
      hover: 'hover:bg-success-700',
      focus: 'focus:ring-success-500',
    },
    edit: {
      bg: 'bg-primary-600',
      hover: 'hover:bg-primary-700',
      focus: 'focus:ring-primary-500',
    },
    delete: {
      bg: 'bg-danger-600',
      hover: 'hover:bg-danger-700',
      focus: 'focus:ring-danger-500',
    },
    warning: {
      bg: 'bg-warning-600',
      hover: 'hover:bg-warning-700',
      focus: 'focus:ring-warning-500',
    },
    info: {
      bg: 'bg-primary-600',
      hover: 'hover:bg-primary-700',
      focus: 'focus:ring-primary-500',
    },
  }
  return classes[props.type]
})

const defaultTitles = computed(() => {
  const titles = {
    add: 'تأكيد الإضافة',
    edit: 'تأكيد التعديل',
    delete: 'تأكيد الحذف',
    warning: 'تحذير',
    info: 'معلومة',
  }
  return titles[props.type]
})

const title = computed(() => {
  return props.title || defaultTitles.value
})

function handleConfirm() {
  emit('confirm')
  emit('update:modelValue', false)
}

function handleCancel() {
  emit('cancel')
  emit('update:modelValue', false)
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-enter-active,
.scale-leave-active {
  transition: all 0.3s ease;
}

.scale-enter-from,
.scale-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>

