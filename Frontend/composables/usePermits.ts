import { ref } from 'vue'
import { httpGet, httpPost, httpPut, httpDelete } from '../utils/http'

export interface PermitApplication {
  id: number
  applicant_name: string
  applicant_email: string
  permit_type: string
  application_status: 'Pending' | 'Approved' | 'Rejected'
  submitted_at: string | Date
}

export interface CreatePermitDto {
  applicant_name: string
  applicant_email: string
  permit_type: string
}

export interface UpdatePermitDto {
  applicant_name?: string
  applicant_email?: string
  permit_type?: string
  application_status?: 'Pending' | 'Approved' | 'Rejected'
}

/**
 * Composable for permit operations
 * 
 * This is a client-side wrapper that makes HTTP requests to Nuxt server routes.
 * The server routes (server/api/permits/*.ts) then use the server-side functions
 * from server/api/permits/index.ts to communicate with the backend API.
 * 
 * Architecture:
 * Client (browser) → usePermits.ts → HTTP → Nuxt server routes → server/api/permits/index.ts → Backend API (NestJS)
 */
export const usePermits = () => {
  const isLoading = ref(false)
  const loadingMessage = ref('')

  /**
   * Get all permits
   * Calls: GET /api/permits (Nuxt server route)
   * Which uses: server/api/permits/index.ts → getPermits()
   * Which calls: Backend API at http://localhost:3004/api/permits
   */
  const getPermits = async (): Promise<PermitApplication[]> => {
    isLoading.value = true
    loadingMessage.value = 'جاري تحميل التصاريح...'
    try {
      return await httpGet<PermitApplication[]>('/api/permits', {
        timeout: 10000,
        retry: 1,
      })
    } catch (error: any) {
      console.error('[usePermits] Failed to fetch permits:', error)
      throw error
    } finally {
      isLoading.value = false
      loadingMessage.value = ''
    }
  }

  /**
   * Get a single permit by ID
   * Calls: GET /api/permits/:id (Nuxt server route)
   * Which uses: server/api/permits/index.ts → getPermitById()
   */
  const getPermitById = async (id: number): Promise<PermitApplication> => {
    isLoading.value = true
    loadingMessage.value = 'جاري تحميل بيانات التصريح...'
    try {
      return await httpGet<PermitApplication>(`/api/permits/${id}`, {
        timeout: 10000,
        retry: 1,
      })
    } catch (error: any) {
      console.error(`[usePermits] Failed to fetch permit ${id}:`, error)
      throw error
    } finally {
      isLoading.value = false
      loadingMessage.value = ''
    }
  }

  /**
   * Create a new permit
   * Calls: POST /api/permits (Nuxt server route)
   * Which uses: server/api/permits/index.ts → createPermit()
   */
  const createPermit = async (data: CreatePermitDto): Promise<PermitApplication> => {
    isLoading.value = true
    loadingMessage.value = 'جاري إرسال الطلب...'
    try {
      return await httpPost<PermitApplication>('/api/permits', data, {
        timeout: 15000,
        retry: 1,
      })
    } catch (error: any) {
      console.error('[usePermits] Failed to create permit:', error)
      throw error
    } finally {
      isLoading.value = false
      loadingMessage.value = ''
    }
  }

  /**
   * Update an existing permit
   * Calls: PUT /api/permits/:id (Nuxt server route)
   * Which uses: server/api/permits/index.ts → updatePermit()
   */
  const updatePermit = async (
    id: number,
    data: UpdatePermitDto
  ): Promise<PermitApplication> => {
    isLoading.value = true
    loadingMessage.value = 'جاري تحديث الطلب...'
    try {
      return await httpPut<PermitApplication>(`/api/permits/${id}`, data, {
        timeout: 15000,
        retry: 1,
      })
    } catch (error: any) {
      console.error(`[usePermits] Failed to update permit ${id}:`, error)
      throw error
    } finally {
      isLoading.value = false
      loadingMessage.value = ''
    }
  }

  /**
   * Delete a permit
   * Calls: DELETE /api/permits/:id (Nuxt server route)
   * Which uses: server/api/permits/index.ts → deletePermit()
   */
  const deletePermit = async (id: number): Promise<{ success: boolean; message: string }> => {
    isLoading.value = true
    loadingMessage.value = 'جاري حذف التصريح...'
    try {
      return await httpDelete<{ success: boolean; message: string }>(`/api/permits/${id}`, {
        timeout: 15000,
        retry: 1,
      })
    } catch (error: any) {
      console.error(`[usePermits] Failed to delete permit ${id}:`, error)
      throw error
    } finally {
      isLoading.value = false
      loadingMessage.value = ''
    }
  }

  return {
    getPermits,
    getPermitById,
    createPermit,
    updatePermit,
    deletePermit,
    isLoading,
    loadingMessage,
  }
}

