const configuredApi = import.meta.env.VITE_API_URL;
const API = configuredApi && !configuredApi.includes('campus-lost-found-api.onrender.com')
  ? configuredApi
  : 'https://campus-lost-found-api-8pjb.onrender.com/api';
async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, { headers: { 'Content-Type': 'application/json', ...options.headers }, ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}
export const getItems = (filters = {}) => request(`/items?${new URLSearchParams(Object.entries(filters).filter(([, value]) => value))}`);
export const getItem = (id) => request(`/items/${id}`);
export const createItem = (item) => request('/items', { method: 'POST', body: JSON.stringify(item) });
export const updateItem = (id, item) => request(`/items/${id}`, { method: 'PUT', body: JSON.stringify(item) });
export const deleteItem = (id) => request(`/items/${id}`, { method: 'DELETE' });
