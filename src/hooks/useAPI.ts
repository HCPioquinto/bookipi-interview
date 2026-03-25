const API_BASE_URL = 'http://localhost:4000'
const token = import.meta.env.VITE_TOKEN || '40649da0-5a2f-41d9-852e-1848e4443adb'

// Wrapper hook that adds Authorization token to all API calls
export function useAPI() {
  async function fetchAPI<T>(
    endpoint: string,
    options?: RequestInit,
  ): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
        ...options?.headers,
      },
    })

    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }

    if (response.status === 204) {
      return undefined as T
    }

    return response.json()
  }

  return { fetchAPI }
}
