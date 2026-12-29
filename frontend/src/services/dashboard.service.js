const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export async function getDashboard() { const response = await fetch(`${API}/dashboard`); if (!response.ok) throw new Error('Could not load dashboard'); return response.json(); }
