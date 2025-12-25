<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <header class="bg-white shadow-sm">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <TextHandlingComponent
          as="h1"
          text="بوابة طلبات التصاريح"
          size="3xl"
          weight="bold"
          color="default"
        />
        <TextHandlingComponent
          as="p"
          text="عرض وإدارة طلبات التصاريح المقدمة"
          size="base"
          color="secondary"
          class="mt-2"
        />
      </div>
    </header>

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- Action Button -->
      <div class="mb-6 flex justify-end">
        <NuxtLink
          to="/apply"
          class="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-green-700 hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
        >
          تقديم طلب جديد
        </NuxtLink>
      </div>

      <!-- Loading State -->
      <LoadingComponent
        v-if="pending"
        size="lg"
        variant="primary"
        text="جاري تحميل البيانات..."
        :full-screen="false"
      />

      <!-- Error State -->
      <EventHandlingComponent
        v-else-if="error"
        type="error"
        title="خطأ في تحميل البيانات"
        :message="error.message || 'حدث خطأ أثناء تحميل الطلبات'"
        :dismissible="true"
        @dismiss="refresh()"
      />

      <!-- Applications List -->
      <div v-else-if="data && data.length > 0" class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PermitCardComponent
          v-for="application in data"
          :key="application.id"
          :permit="application"
          :hoverable="true"
          @click="handleCardClick"
          @edit="handleEdit"
          @delete="handleDelete"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12 bg-white rounded-lg shadow">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <TextHandlingComponent
          as="h3"
          text="لا توجد طلبات"
          size="sm"
          weight="medium"
          color="default"
          class="mt-2"
        />
        <TextHandlingComponent
          as="p"
          text="لم يتم تقديم أي طلبات تصريح حتى الآن."
          size="sm"
          color="gray"
          class="mt-1"
        />
        <div class="mt-6">
          <NuxtLink
            to="/apply"
            class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700"
          >
            تقديم طلب جديد
          </NuxtLink>
        </div>
      </div>
    </main>

    <!-- Confirmation Dialog -->
    <AlertComponent
      v-model="showConfirmDialog"
      :type="actionType"
      :message="confirmMessage"
      @confirm="handleConfirm"
      @cancel="handleCancel"
    />

    <!-- HTTP Request Loading Overlay -->
    <LoadingComponent
      v-if="isHttpLoading"
      size="lg"
      variant="primary"
      :text="loadingMessage || 'جاري المعالجة...'"
      :overlay="true"
      :full-screen="true"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAsyncData } from 'nuxt/app'
import { usePermits, type PermitApplication } from '../composables/usePermits'

const router = useRouter()
const { getPermits, deletePermit, isLoading: isHttpLoading, loadingMessage } = usePermits()

const { data, pending, error, refresh } = await useAsyncData<PermitApplication[]>(
  'permits',
  () => getPermits(),
  {
    // Only fetch on client side to avoid duplicate SSR/CSR requests
    server: false,
    // Cache the data for 30 seconds
    lazy: false,
  }
)

const handleCardClick = (permit: PermitApplication) => {
  // Handle card click - can navigate to detail page, show modal, etc.
  console.log('Card clicked:', permit)
  // Example: router.push(`/permits/${permit.id}`)
}

const showConfirmDialog = ref(false)
const actionType = ref<'add' | 'edit' | 'delete'>('delete')
const confirmMessage = ref('')
const pendingAction = ref<(() => Promise<void>) | null>(null)

const handleEdit = (permit: PermitApplication) => {
  // Navigate to edit page with permit ID
  router.push(`/apply?id=${permit.id}`)
}

const handleDelete = (permit: PermitApplication) => {
  actionType.value = 'delete'
  confirmMessage.value = `هل أنت متأكد من حذف تصريح ${permit.applicant_name}؟`
  pendingAction.value = async () => {
    try {
      await deletePermit(permit.id)
      
      // Refresh the list after successful deletion
      await refresh()
    } catch (error: any) {
      console.error('Failed to delete permit:', error)
      alert('حدث خطأ أثناء حذف التصريح')
    }
  }
  showConfirmDialog.value = true
}

const handleConfirm = async () => {
  if (pendingAction.value) {
    await pendingAction.value()
  }
  showConfirmDialog.value = false
  pendingAction.value = null
}

const handleCancel = () => {
  showConfirmDialog.value = false
  pendingAction.value = null
}

// Refresh data every 30 seconds
let interval: NodeJS.Timeout | null = null

onMounted(() => {
  interval = setInterval(() => {
    // refresh()
  }, 30000)
})

onUnmounted(() => {
  if (interval) {
    clearInterval(interval)
    interval = null
  }
})
</script>

