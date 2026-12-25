// Single clean helper for talking to our Express.js + PostgreSQL backend API!
const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Request failed (${response.status})`);
  }
  return data;
}

export const api = {
  getBootstrap: () => request('/bootstrap'),

  updateProfile: (payload) =>
    request('/profile', { method: 'PATCH', body: JSON.stringify(payload) }),

  createSubject: (payload) =>
    request('/subjects', { method: 'POST', body: JSON.stringify(payload) }),
  deleteSubject: (id) =>
    request(`/subjects/${id}`, { method: 'DELETE' }),

  createTask: (payload) =>
    request('/tasks', { method: 'POST', body: JSON.stringify(payload) }),
  updateTask: (id, payload) =>
    request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteTask: (id) =>
    request(`/tasks/${id}`, { method: 'DELETE' }),

  createNote: (payload) =>
    request('/notes', { method: 'POST', body: JSON.stringify(payload) }),
  updateNote: (id, payload) =>
    request(`/notes/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteNote: (id) =>
    request(`/notes/${id}`, { method: 'DELETE' }),

  createEvent: (payload) =>
    request('/events', { method: 'POST', body: JSON.stringify(payload) }),
  updateEvent: (id, payload) =>
    request(`/events/${id}`, { method: 'PATCH', body: JSON.stringify(payload) }),
  deleteEvent: (id) =>
    request(`/events/${id}`, { method: 'DELETE' }),
};
