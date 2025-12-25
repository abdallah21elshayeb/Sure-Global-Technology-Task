<template>
  <form @submit.prevent="showConfirmation" class="bg-white shadow-md rounded-lg p-6 md:p-8 relative">
    <!-- Applicant Name -->
    <InputComponent
      v-model="formData.applicant_name"
      label="اسم مقدم الطلب"
      type="text"
      placeholder="أدخل اسم مقدم الطلب"
      :required="true"
      :error="errors.applicant_name"
      id="applicant_name"
    />

    <!-- Applicant Email -->
    <InputComponent
      v-model="formData.applicant_email"
      label="البريد الإلكتروني"
      type="email"
      placeholder="example@email.com"
      :required="true"
      :error="errors.applicant_email"
      id="applicant_email"
    />

    <!-- Permit Type -->
    <div class="mb-6">
      <label for="permit_type" class="block text-sm font-medium text-gray-700 mb-2">
        نوع التصريح <span class="text-danger-500">*</span>
      </label>
      <select
        id="permit_type"
        v-model="formData.permit_type"
        required
        :class="[
          'w-full py-2 pr-4 pl-6 border rounded-md shadow-sm focus:ring-primary-500 focus:border-primary-500 bg-white appearance-none',
          errors.permit_type ? 'border-danger-300' : 'border-gray-300'
        ]"
        style="background-image: url('data:image/svg+xml;charset=UTF-8,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27currentColor%27 stroke-width=%272%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27%3e%3cpolyline points=%276 9 12 15 18 9%27%3e%3c/polyline%3e%3c/svg%3e'); background-repeat: no-repeat; background-position: left 10px center; background-size: 20px;"
      >
        <option value="">اختر نوع التصريح</option>
        <option v-for="permitType in permitTypes" :key="permitType" :value="permitType">
          تصريح {{ permitType }}
        </option>
      </select>

      <p v-if="errors.permit_type" class="mt-1 text-sm text-danger-600">
        {{ errors.permit_type }}
      </p>
    </div>

    <!-- Success Message -->
    <EventHandlingComponent
      v-if="successMessage"
      type="success"
      :message="successMessage"
      :dismissible="true"
      @dismiss="successMessage = ''"
    />

    <!-- Error Message -->
    <EventHandlingComponent
      v-if="errorMessage"
      type="error"
      :message="errorMessage"
      :dismissible="true"
      @dismiss="errorMessage = ''"
    />

    <!-- Loading Overlay -->
    <LoadingComponent
      v-if="isSubmitting"
      size="md"
      variant="primary"
      :text="isEditMode ? 'جاري تحديث الطلب...' : 'جاري إرسال الطلب...'"
      :overlay="true"
      :full-screen="false"
      custom-class="absolute inset-0 bg-white bg-opacity-95 rounded-lg"
    />

    <!-- Submit Button -->
    <div class="flex items-center justify-center space-x-reverse space-x-4">
      <button
        type="button"
        @click="showConfirmation"
        :disabled="isSubmitting"
        class="px-6 py-2 border border-transparent rounded-md shadow-sm text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        <span v-if="isSubmitting">{{ submitButtonText }}</span>
        <span v-else>{{ isEditMode ? 'تحديث الطلب' : 'إرسال الطلب' }}</span>
      </button>
      <slot name="cancel">
        <NuxtLink
          to="/"
          class="px-6 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
        >
          إلغاء
        </NuxtLink>
      </slot>
    </div>
  </form>

  <!-- Confirmation Dialog -->
  <AlertComponent
    v-model="showConfirmDialog"
    :type="isEditMode ? 'edit' : 'add'"
    :message="confirmMessage"
    :confirm-text="isEditMode ? 'تحديث' : 'إرسال'"
    @confirm="handleConfirmSubmit"
    @cancel="handleCancelConfirm"
  />
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue'
import type { PermitApplication, CreatePermitDto } from '../composables/usePermits'

interface Props {
  permit?: PermitApplication | null
  permitTypes?: string[]
  submitButtonText?: string
  autoSubmit?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  permit: null,
  permitTypes: () => ['بناء', 'تجاري', 'صناعي', 'سكني', 'آخر'],
  submitButtonText: 'جاري الإرسال...',
  autoSubmit: false,
})

const emit = defineEmits<{
  submit: [data: CreatePermitDto]
  success: []
  error: [error: any]
}>()

const isEditMode = computed(() => !!props.permit)

const formData = reactive<CreatePermitDto>({
  applicant_name: '',
  applicant_email: '',
  permit_type: '',
})

const errors = reactive({
  applicant_name: '',
  applicant_email: '',
  permit_type: '',
})

const isSubmitting = ref(false)
const successMessage = ref('')
const errorMessage = ref('')
const showConfirmDialog = ref(false)

const confirmMessage = computed(() => {
  if (isEditMode.value) {
    return `هل أنت متأكد من تحديث طلب التصريح؟`
  }
  return `هل أنت متأكد من إرسال طلب التصريح؟`
})

// Initialize form with permit data if editing
watch(
  () => props.permit,
  (permit) => {
    if (permit) {
      formData.applicant_name = permit.applicant_name || ''
      formData.applicant_email = permit.applicant_email || ''
      formData.permit_type = permit.permit_type || ''
    } else {
      // Reset form for new permit
      formData.applicant_name = ''
      formData.applicant_email = ''
      formData.permit_type = ''
    }
    // Clear errors when form data changes
    errors.applicant_name = ''
    errors.applicant_email = ''
    errors.permit_type = ''
    successMessage.value = ''
    errorMessage.value = ''
  },
  { immediate: true }
)

const validateForm = (): boolean => {
  let isValid = true

  // Reset errors
  errors.applicant_name = ''
  errors.applicant_email = ''
  errors.permit_type = ''

  // Validate name
  if (!formData.applicant_name.trim()) {
    errors.applicant_name = 'اسم مقدم الطلب مطلوب'
    isValid = false
  }

  // Validate email
  if (!formData.applicant_email.trim()) {
    errors.applicant_email = 'البريد الإلكتروني مطلوب'
    isValid = false
  } else {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.applicant_email)) {
      errors.applicant_email = 'البريد الإلكتروني غير صحيح'
      isValid = false
    }
  }

  // Validate permit type
  if (!formData.permit_type) {
    errors.permit_type = 'نوع التصريح مطلوب'
    isValid = false
  }

  return isValid
}

const showConfirmation = () => {
  if (!validateForm()) {
    return
  }
  showConfirmDialog.value = true
}

const handleConfirmSubmit = async () => {
  successMessage.value = ''
  errorMessage.value = ''
  showConfirmDialog.value = false

  isSubmitting.value = true

  try {
    emit('submit', { ...formData })
    
    if (props.autoSubmit) {
      // If autoSubmit is true, the parent will handle the API call
      // Otherwise, just emit the submit event
      return
    }
  } catch (error: any) {
    errorMessage.value = error.data?.message || error.message || 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.'
    emit('error', error)
  } finally {
    isSubmitting.value = false
  }
}

const handleCancelConfirm = () => {
  showConfirmDialog.value = false
}

const handleSubmit = async () => {
  // This is kept for backward compatibility but now just shows confirmation
  showConfirmation()
}

// Expose methods for parent component
defineExpose({
  validate: validateForm,
  reset: () => {
    formData.applicant_name = ''
    formData.applicant_email = ''
    formData.permit_type = ''
    errors.applicant_name = ''
    errors.applicant_email = ''
    errors.permit_type = ''
    successMessage.value = ''
    errorMessage.value = ''
  },
  setSuccessMessage: (message: string) => {
    successMessage.value = message
  },
  setErrorMessage: (message: string) => {
    errorMessage.value = message
  },
  setSubmitting: (value: boolean) => {
    isSubmitting.value = value
  },
})
</script>

