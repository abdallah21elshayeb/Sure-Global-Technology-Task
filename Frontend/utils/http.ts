import { $fetch } from 'ofetch'

interface HttpOptions {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: any
  headers?: Record<string, string>
  timeout?: number
  retry?: number
  params?: Record<string, any>
}

/**
 * Generic HTTP client function for making API requests (client-side)
 * @param endpoint - API endpoint path
 * @param options - HTTP request options
 * @returns Promise with response data
 */
export async function httpRequest<T = any>(
  endpoint: string,
  options: HttpOptions = {}
): Promise<T> {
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
    // $fetch handles relative URLs and query parameters automatically in Nuxt
    const response = await $fetch<T>(endpoint, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      query: params,
      timeout,
      retry,
    })

    return response
  } catch (error: any) {
    console.error(`[HTTP Client] ${method} ${endpoint} failed:`, {
      statusCode: error.statusCode || error.status,
      message: error.message,
      data: error.data,
    })
    throw error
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

