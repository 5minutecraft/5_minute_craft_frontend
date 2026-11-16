const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

// One place for every call to the backend: adds the token and turns errors into readable messages.
async function request(path, { method = 'GET', body, token } = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => ({}));
    // FastAPI validation errors (422) send a list; show the first message.
    const detail = Array.isArray(data.detail) ? data.detail[0]?.msg : data.detail;
    const error = new Error(detail || `Eroare server (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return response.status === 204 ? null : response.json();
}

export const authApi = {
  register: (user) => request('/auth/register', { method: 'POST', body: user }),
  login: (credentials) => request('/auth/login', { method: 'POST', body: credentials }),
  getProfile: (token) => request('/auth/profile', { token }),
};

export const facilityApi = {
  list: () => request('/facilities'),
};

export const reservationApi = {
  list: (token) => request('/reservations', { token }),
  create: (reservation, token) => request('/reservations', { method: 'POST', body: reservation, token }),
  update: (id, reservation, token) => request(`/reservations/${id}`, { method: 'PUT', body: reservation, token }),
  setStatus: (id, status, token) => request(`/reservations/${id}/status`, { method: 'PUT', body: { status }, token }),
  remove: (id, token) => request(`/reservations/${id}`, { method: 'DELETE', token }),
};
