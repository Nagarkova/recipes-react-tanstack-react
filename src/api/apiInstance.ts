import { API_BASE_URL } from './constants'
import { QueryClient } from '@tanstack/react-query'

class ApiInstance {
  private baseURL: string
  private queryClient?: QueryClient

  constructor(baseURL: string, queryClient?: QueryClient) {
    this.baseURL = baseURL
    this.queryClient = queryClient
  }

  /**
   * Set QueryClient for programmatic queries
   * This allows using TanStack Query's caching and retry logic
   */
  setQueryClient(queryClient: QueryClient) {
    this.queryClient = queryClient
  }

  async get<T>(endpoint: string, options?: { useQuery?: boolean; queryKey?: string[] }): Promise<T> {
    // If QueryClient is available and useQuery is enabled, use TanStack Query
    if (this.queryClient && options?.useQuery && options?.queryKey) {
      return this.queryClient.fetchQuery<T>({
        queryKey: options.queryKey,
        queryFn: async () => {
          const response = await fetch(`${this.baseURL}${endpoint}`)
          if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`)
          }
          return response.json()
        },
      })
    }

    // Default: direct fetch (used by components with useQuery hooks)
    const response = await fetch(`${this.baseURL}${endpoint}`)

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  async put<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }

  async delete<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: 'DELETE',
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return response.json()
  }
}

export const apiInstance = new ApiInstance(API_BASE_URL)
