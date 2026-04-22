const request = async (path, options = {}) => {
  const response = await fetch(path, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  })

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong')
  }

  return data
}

export const api = {
  getAlumni: (params = {}) => {
    const search = new URLSearchParams()

    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        search.set(key, value)
      }
    })

    const query = search.toString()
    return request(`/api/alumni${query ? `?${query}` : ''}`)
  },
  getStories: () => request('/api/stories'),
  getOverview: () => request('/api/overview'),
  login: (payload) =>
    request('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  register: (payload) =>
    request('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  sendContact: (payload) =>
    request('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  subscribe: (payload) =>
    request('/api/subscribe', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}
