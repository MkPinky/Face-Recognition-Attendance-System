import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

/**
 * Project API contract from the project document: POST /api/auth/login.
 * This UI sends { email, password }. If your FastAPI endpoint expects form-data,
 * rename fields, or returns a different response shape, adjust this adapter only.
 */
export async function loginUser(email, password) {
  const response = await api.post('/api/auth/login', { email, password });
  const data = response.data;

  // Common response shapes are supported. Confirm your exact FastAPI response.
  const token = data.access_token ?? data.token ?? data.accessToken;
  const user = data.user ?? data;
  const role = String(user.role ?? data.role ?? '').toLowerCase();

  if (!token) throw new Error('Login succeeded but the API response did not include an access token. Check authService.js against your FastAPI response.');
  if (!['admin', 'faculty'].includes(role)) throw new Error('The server response did not contain a valid admin/faculty role.');

  return { token, user: { ...user, role } };
}
