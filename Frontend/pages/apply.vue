<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">
              تقديم طلب تصريح جديد
            </h1>
            <p class="mt-2 text-gray-600">
              يرجى ملء جميع الحقول المطلوبة أدناه
            </p>
          </div>
          <NuxtLink
            to="/"
            class="text-primary-600 hover:text-primary-700 font-medium"
          >
            ← العودة للقائمة
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
      <!-- Page Loading (for loading permit data) -->
      <LoadingComponent
        v-if="isLoadingPermit"
        size="lg"
        variant="primary"
        text="جاري تحميل بيانات التصريح..."
        :overlay="true"
        :full-screen="false"
        custom-class="absolute inset-0 bg-white bg-opacity-95 rounded-lg z-10"
      />

      <!-- HTTP Request Loading (for create/update) -->
      <LoadingComponent
        v-if="isHttpLoading"
        size="lg"
        variant="primary"
        :text="loadingMessage || 'جاري المعالجة...'"
        :overlay="true"
        :full-screen="false"
        custom-class="absolute inset-0 bg-white bg-opacity-95 rounded-lg z-10"
      />

      <PermitFormComponent
        ref="formRef"
        :permit="permitToEdit"
        :permit-types="permitTypes"
        :auto-submit="true"
        @submit="handleSubmit"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { usePermits } from '../composables/usePermits'
import type { CreatePermitDto } from '../composables/usePermits'

const permitTypes = ref([
  'بناء',
  'تجاري',
  'صناعي',
  'سكني',
  'آخر',
])

const route = useRoute()
const router = useRouter()
const { createPermit, updatePermit, getPermitById, isLoading: isHttpLoading, loadingMessage } = usePermits()
const formRef = ref<any>(null)
const permitToEdit = ref<any>(null)
const isLoadingPermit = ref(false)

const isEditMode = computed(() => !!route.query.id)

// Load permit data if in edit mode
onMounted(async () => {
  if (isEditMode.value && route.query.id) {
    isLoadingPermit.value = true
    try {
      const permitId = Number(route.query.id)
      permitToEdit.value = await getPermitById(permitId)
    } catch (error: any) {
      console.error('Failed to load permit:', error)
      // Redirect to create mode if permit not found
      router.replace('/apply')
    } finally {
      isLoadingPermit.value = false
    }
  }
})

const handleSubmit = async (data: CreatePermitDto) => {
  if (!formRef.value) return

  formRef.value.setSubmitting(true)
  formRef.value.setErrorMessage('')

  try {
    if (isEditMode.value && permitToEdit.value) {
      // Update existing permit
      await updatePermit(permitToEdit.value.id, data)
      formRef.value.setSuccessMessage('تم تحديث الطلب بنجاح!')
    } else {
      // Create new permit
      await createPermit(data)
      formRef.value.setSuccessMessage('تم إرسال الطلب بنجاح! سيتم مراجعته قريباً.')
    }
    
    // Reset form
    formRef.value.reset()

    // Redirect to home page after 2 seconds
    setTimeout(() => {
      router.push('/')
    }, 2000)
  } catch (error: any) {
    const errorMsg = error.data?.message || error.message || 'حدث خطأ أثناء إرسال الطلب. يرجى المحاولة مرة أخرى.'
    formRef.value.setErrorMessage(errorMsg)
  } finally {
    formRef.value.setSubmitting(false)
  }
}
</script>

