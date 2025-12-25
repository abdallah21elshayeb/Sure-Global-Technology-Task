import { $fetch } from 'ofetch'
import { createError } from 'h3'

interface HttpOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: any
  headers?: Record<string, string>
  timeout?: number
  retry?: number
  params?: Record<string, any>
}

interface HttpError {
  statusCode?: number
  statusMessage?: string
  message?: string
  data?: any
}

/**
 * Generic HTTP client function for making API requests
 * @param endpoint - API endpoint path (without base URL)
 * @param options - HTTP request options
 * @returns Promise with response data
 */
export async function httpRequest<T = any>(
  endpoint: string,
  options: HttpOptions = {}
): Promise<T> {
  // @ts-ignore - useRuntimeConfig is auto-imported in Nuxt server routes
  const config = useRuntimeConfig()
  const backendUrl = config.public.apiBase

  const {
    method = 'GET',
    body,
    headers = {
      'Content-Type': 'application/json',
    },
    timeout = 10000,
    retry = 1,
    params,
  } = options

  try {
    const url = new URL(endpoint, backendUrl)
    
    // Add query parameters if provided
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value))
        }
      })
    }

    const response = await $fetch<T>(url.toString(), {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      timeout,
      retry,
    })

    return response
  } catch (error: any) {
    const httpError: HttpError = {
      statusCode: error.statusCode || error.status || 500,
      statusMessage: error.statusMessage || error.statusText || 'Request failed',
      message: error.message || 'An error occurred',
      data: error.data || error.response?.data,
    }

    console.error(`[HTTP] ${method} ${endpoint} failed:`, {
      statusCode: httpError.statusCode,
      message: httpError.message,
      data: httpError.data,
    })

    throw createError({
      statusCode: httpError.statusCode,
      statusMessage: httpError.statusMessage,
      message: httpError.message,
      data: httpError.data,
    })
  }
}

/**
 * GET request helper
 */
export async function httpGet<T = any>(
  endpoint: string,
  options?: Omit<HttpOptions, 'method' | 'body'>
): Promise<T> {
  return httpRequest<T>(endpoint, { ...options, method: 'GET' })
}

/**
 * POST request helper
 */
export async function httpPost<T = any>(
  endpoint: string,
  body?: any,
  options?: Omit<HttpOptions, 'method' | 'body'>
): Promise<T> {
  return httpRequest<T>(endpoint, { ...options, method: 'POST', body })
}

/**
 * PUT request helper
 */
export async function httpPut<T = any>(
  endpoint: string,
  body?: any,
  options?: Omit<HttpOptions, 'method' | 'body'>
): Promise<T> {
  return httpRequest<T>(endpoint, { ...options, method: 'PUT', body })
}

/**
 * PATCH request helper
 */
export async function httpPatch<T = any>(
  endpoint: string,
  body?: any,
  options?: Omit<HttpOptions, 'method' | 'body'>
): Promise<T> {
  return httpRequest<T>(endpoint, { ...options, method: 'PATCH', body })
}

/**
 * DELETE request helper
 */
export async function httpDelete<T = any>(
  endpoint: string,
  options?: Omit<HttpOptions, 'method' | 'body'>
): Promise<T> {
  return httpRequest<T>(endpoint, { ...options, method: 'DELETE' })
}

