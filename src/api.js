const API_BASE_URL = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '')

export async function apiRequest(path, options = {}) {
  const headers = { ...options.headers }
  const token = localStorage.getItem('careerconnect_token')

  if (token) headers.Authorization = `Bearer ${token}`
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  let response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers,
      body: options.body && !(options.body instanceof FormData)
        ? JSON.stringify(options.body)
        : options.body,
    })
  } catch {
    throw new Error('Cannot reach the API. Check the API URL and backend status.')
  }

  if (response.status === 204) return null

  const result = await response.json().catch(() => ({}))
  if (!response.ok) {
    const error = new Error(result.message || 'The request failed. Please try again.')
    error.status = response.status
    throw error
  }
  return result
}
