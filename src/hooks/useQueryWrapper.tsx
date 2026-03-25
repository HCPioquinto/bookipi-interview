import {
  useQuery,
  useMutation,
  type UseQueryOptions,
  type UseMutationOptions,
} from '@tanstack/react-query'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000'

const token = import.meta.env.VITE_TOKEN || '40649da0-5a2f-41d9-852e-1848e4443adb'

export function useQueryWrapper<TData = unknown>(
  endpoint: string,
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
  body?: Object,
  options?: Omit<UseQueryOptions<TData, Error>, 'queryKey' | 'queryFn'>,
) {
  return useQuery<TData, Error>({
    queryKey: [endpoint, body],
    queryFn: async () => {
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      }

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method,
        headers,
        ...(body && { body: JSON.stringify(body) }),
      })

      if (!response.ok) throw new Error('API Error')
      return response.json()
    },
    ...options,
  })
}

export function useMutationWrapper<TData = unknown, TVariables = unknown>(
  endpoint: string,
  method: 'POST' | 'PATCH' | 'DELETE',
  options?: Omit<UseMutationOptions<TData, Error, TVariables>, 'mutationFn'>,
) {
  return useMutation<TData, Error, TVariables>({
    mutationFn: async (data: TVariables) => {
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      }

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method,
        headers,
        body: JSON.stringify(data),
      })
      if (!response.ok) throw new Error('API Error')
      return response.json()
    },
    ...options,
  })
}
