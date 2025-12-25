import { httpGet, httpPost, httpPut, httpDelete } from '../../utils/http'
import { createError } from 'h3'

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
 * Get all permits
 */
export async function getPermits(): Promise<PermitApplication[]> {
  try {
    return await httpGet<PermitApplication[]>('/api/permits', {
      timeout: 10000,
      retry: 1,
    })
  } catch (error: any) {
    console.error('[Permits API] Failed to fetch permits:', error)
    throw error
  }
}

/**
 * Get a single permit by ID
 */
export async function getPermitById(id: number): Promise<PermitApplication> {
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Permit ID is required',
    })
  }

  try {
    return await httpGet<PermitApplication>(`/api/permits/${id}`, {
      timeout: 10000,
      retry: 1,
    })
  } catch (error: any) {
    console.error(`[Permits API] Failed to fetch permit ${id}:`, error)
    throw error
  }
}

/**
 * Create a new permit
 */
export async function createPermit(data: CreatePermitDto): Promise<PermitApplication> {
  // Validate required fields
  if (!data.applicant_name || !data.applicant_email || !data.permit_type) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Missing required fields: applicant_name, applicant_email, permit_type',
    })
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(data.applicant_email)) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid email format',
    })
  }

  try {
    console.log('[Permits API] Creating permit:', {
      applicant_name: data.applicant_name,
      applicant_email: data.applicant_email,
      permit_type: data.permit_type,
    })

    return await httpPost<PermitApplication>('/api/permits', data, {
      timeout: 15000,
      retry: 1,
    })
  } catch (error: any) {
    console.error('[Permits API] Failed to create permit:', error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.data?.message || error.statusMessage || error.message || 'Failed to create permit',
      data: error.data,
    })
  }
}

/**
 * Update an existing permit
 */
export async function updatePermit(
  id: number,
  data: UpdatePermitDto
): Promise<PermitApplication> {
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Permit ID is required',
    })
  }

  // Validate email format if provided
  if (data.applicant_email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.applicant_email)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid email format',
      })
    }
  }

  try {
    console.log(`[Permits API] Updating permit ${id}:`, data)

    return await httpPut<PermitApplication>(`/api/permits/${id}`, data, {
      timeout: 15000,
      retry: 1,
    })
  } catch (error: any) {
    console.error(`[Permits API] Failed to update permit ${id}:`, error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.data?.message || error.statusMessage || error.message || 'Failed to update permit',
      data: error.data,
    })
  }
}

/**
 * Delete a permit
 */
export async function deletePermit(id: number): Promise<{ success: boolean; message: string }> {
  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Permit ID is required',
    })
  }

  try {
    await httpDelete(`/api/permits/${id}`, {
      timeout: 15000,
      retry: 1,
    })

    return {
      success: true,
      message: 'تم حذف التصريح بنجاح',
    }
  } catch (error: any) {
    console.error(`[Permits API] Failed to delete permit ${id}:`, error)
    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.statusMessage || 'Failed to delete permit',
      message: error.message || 'حدث خطأ أثناء حذف التصريح',
    })
  }
}

