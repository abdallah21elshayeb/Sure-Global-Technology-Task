<template>
    <div :class="[
        'bg-white rounded-lg shadow-md transition-shadow p-6',
        hoverable ? 'hover:shadow-lg cursor-pointer' : '',
        clickable ? 'hover:shadow-lg cursor-pointer' : ''
    ]" @click="handleClick">
        <!-- Header with Name and Status -->
        <div class="flex items-start justify-between mb-4">
            <TextHandlingComponent as="h3" :text="permit.applicant_name" size="lg" weight="semibold" color="default" />

            <StatusBadge :status="permit.application_status" />
        </div>

        <!-- Permit Details -->
        <div class="space-y-3 text-sm text-gray-600">
            <!-- Email -->
            <div class="flex items-center">
                <svg class="h-5 w-5 text-gray-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>{{ permit.applicant_email }}</span>
            </div>

            <!-- Permit Type -->
            <div class="flex items-center">
                <svg class="h-5 w-5 text-gray-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span class="font-medium">نوع التصريح:</span>
                <span class="mr-2">{{ permit.permit_type }}</span>
            </div>

            <!-- Submission Date -->
            <div class="flex items-center">
                <svg class="h-5 w-5 text-gray-400 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>{{ formattedDate }}</span>

            </div>
        </div>

        <!-- Custom Content Slot -->
        <div v-if="$slots.default" class="mt-4">
            <slot />
        </div>

        <!-- Actions Slot -->
        <div v-if="$slots.actions" class="mt-4 pt-4 border-t border-gray-200">
            <slot name="actions" />
        </div>

        <!-- Action Buttons - Bottom Right -->
        <div v-if="showEdit || showDelete" class="mt-4 flex justify-center w-full gap-2">
            <!-- Edit Button -->
            <button v-if="showEdit" type="button" @click.stop="handleEdit"
                class="flex items-center gap-2 bg-gray-200 p-2 text-primary-600 hover:text-primary-700 hover:bg-primary-50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                :title="editTooltip || 'تعديل التصريح'">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                <TextHandlingComponent as="span" text="تعديل التصريح" size="sm" weight="medium" color="default" />
            </button>

            <!-- Delete Button -->
            <button v-if="showDelete" type="button" @click.stop="handleDelete"
                class="flex items-center gap-2 bg-gray-200 p-2 text-danger-600 hover:text-danger-700 hover:bg-danger-50 rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-danger-500 focus:ring-offset-2"
                :title="deleteTooltip || 'حذف التصريح'">
                <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                <TextHandlingComponent as="span" text="حذف التصريح" size="sm" weight="medium" color="default" />
            </button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface PermitApplication {
    id: number
    applicant_name: string
    applicant_email: string
    permit_type: string
    application_status: 'Pending' | 'Approved' | 'Rejected'
    submitted_at: string | Date
}

interface Props {
    permit: PermitApplication
    hoverable?: boolean
    clickable?: boolean
    dateFormat?: 'short' | 'long' | 'relative'
    showEdit?: boolean
    showDelete?: boolean
    editTooltip?: string
    deleteTooltip?: string
}

const props = withDefaults(defineProps<Props>(), {
    hoverable: true,
    clickable: false,
    dateFormat: 'long',
    showEdit: true,
    showDelete: true,
    editTooltip: 'تعديل التصريح',
    deleteTooltip: 'حذف التصريح',
})

const emit = defineEmits<{
    click: [permit: PermitApplication]
    edit: [permit: PermitApplication]
    delete: [permit: PermitApplication]
}>()

const formattedDate = computed(() => {
    const date = new Date(props.permit.submitted_at)

    if (props.dateFormat === 'short') {
        return new Intl.DateTimeFormat('ar-SA', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        }).format(date)
    }

    if (props.dateFormat === 'relative') {
        const now = new Date()
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

        if (diffInSeconds < 60) return 'منذ لحظات'
        if (diffInSeconds < 3600) return `منذ ${Math.floor(diffInSeconds / 60)} دقيقة`
        if (diffInSeconds < 86400) return `منذ ${Math.floor(diffInSeconds / 3600)} ساعة`
        if (diffInSeconds < 604800) return `منذ ${Math.floor(diffInSeconds / 86400)} يوم`

        return new Intl.DateTimeFormat('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(date)
    }

    // Default: long format
    return new Intl.DateTimeFormat('ar-SA', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date)
})

const handleClick = () => {
    if (props.clickable) {
        emit('click', props.permit)
    }
}

const handleEdit = () => {
    if (props.showEdit) {
        emit('edit', props.permit)
    }
}   

const handleDelete = () => {
    if (props.showDelete) {
        emit('delete', props.permit)
    }
}

</script>
