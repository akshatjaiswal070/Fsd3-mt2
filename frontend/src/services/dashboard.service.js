const configuredApi = import.meta.env.VITE_API_URL;
const API = configuredApi && !configuredApi.includes('campus-lost-found-api.onrender.com')
  ? configuredApi
  : 'https://campus-lost-found-api-8pjb.onrender.com/api';
export async function getDashboard() { const response = await fetch(`${API}/dashboard`); if (!response.ok) throw new Error('Could not load dashboard'); return response.json(); }
