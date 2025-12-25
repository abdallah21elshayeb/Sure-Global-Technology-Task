<template>
  <span
    :class="[
      'status-badge',
      {
        'status-pending': status === 'Pending',
        'status-approved': status === 'Approved',
        'status-rejected': status === 'Rejected',
      },
    ]"
  >
    {{ getStatusText(status) }}
  </span>
</template>

<script setup lang="ts">
interface Props {
  status: 'Pending' | 'Approved' | 'Rejected'
}

const props = defineProps<Props>()

const getStatusText = (status: string) => {
  const statusMap: Record<string, string> = {
    Pending: 'قيد المراجعة',
    Approved: 'مُوافق عليه',
    Rejected: 'مرفوض',
  }
  return statusMap[status] || status
}
</script>

