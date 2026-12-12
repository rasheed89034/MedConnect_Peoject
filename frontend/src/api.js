// const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

// // The FastAPI backend should expose POST /api/ai/chat and securely call OpenAI server-side.
// // Never put an OpenAI secret key in VITE_* variables or browser code.
// export async function askHealthAssistant(messages) {
//   const response = await fetch(`${API_BASE}/api/ai/chat`, {
//     method: 'POST', headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ messages })
//   });
//   if (!response.ok) throw new Error(`Assistant service returned ${response.status}`);
//   const data = await response.json();
//   return data.reply || data.message || data.choices?.[0]?.message?.content || 'I could not generate a response.';
// }

// export async function searchPlaces(query) {
//   if (!query.trim()) return [];
//   const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=8&q=${encodeURIComponent(query)}`;
//   const response = await fetch(url, { headers: { 'Accept-Language': 'en' } });
//   if (!response.ok) throw new Error('Location search is temporarily unavailable.');
//   return response.json();
// }

// export async function searchDoctors({ city, specialty, name } = {}) {
//   const params = new URLSearchParams();
//   if (city) params.set('city', city);
//   if (specialty && specialty !== 'All specialties') params.set('specialization', specialty);
//   if (name) params.set('name', name);
//   const response = await fetch(`${API_BASE}/api/doctors?${params}`);
//   if (!response.ok) throw new Error('Doctor directory is unavailable. Showing demo doctors instead.');
//   return response.json();
// }


export const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// ---------- Auth Token Helpers ----------
export const getToken = () => localStorage.getItem('medconnect_token') || '';
export const setToken = (token) => localStorage.setItem('medconnect_token', token);
export const clearToken = () => localStorage.removeItem('medconnect_token');

function authHeaders(extra = {}) {
  const token = getToken();
  return token ? { Authorization: `Bearer ${token}`, ...extra } : extra;
}

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || `Request failed (${res.status})`);
  return data;
}

// ---------- Auth ----------
export async function registerUser(payload) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return handleResponse(res);
}

export async function loginUser(email, password) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  return handleResponse(res);
}

// ---------- Patient Folders ----------
export async function fetchMyFolders() {
  const res = await fetch(`${API_BASE}/api/folders`, {
    headers: authHeaders()
  });
  return handleResponse(res);
}

export async function createFolderApi({ name, doctorName, notes }) {
  const res = await fetch(`${API_BASE}/api/folders`, {
    method: 'POST',
    headers: authHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({ name, doctorName, notes })
  });
  return handleResponse(res);
}

export async function deleteFolderApi(folderId) {
  const res = await fetch(`${API_BASE}/api/folders/${folderId}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
  return handleResponse(res);
}

// ---------- Medical Report Uploads ----------
export async function uploadReportApi(folderId, file, { title, category, doctor } = {}) {
  const formData = new FormData();
  formData.append('file', file);
  if (title) formData.append('title', title);
  if (category) formData.append('category', category);
  if (doctor) formData.append('doctor', doctor);

  const res = await fetch(`${API_BASE}/api/records/folder/${folderId}`, {
    method: 'POST',
    headers: authHeaders(),
    body: formData
  });
  return handleResponse(res);
}

export async function deleteRecordApi(recordId) {
  const res = await fetch(`${API_BASE}/api/records/${recordId}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
  return handleResponse(res);
}

// ---------- Doctor CNIC Lookup ----------
export async function lookupPatientByCnicApi(cnic) {
  const digits = String(cnic).replace(/\D/g, '');
  const res = await fetch(`${API_BASE}/api/doctor/patient-by-cnic/${digits}`, {
    headers: authHeaders()
  });
  return handleResponse(res);
}

// ---------- Groq AI Health Assistant ----------
export async function askHealthAssistant(messages) {
  const res = await fetch(`${API_BASE}/api/ai/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages })
  });
  const data = await handleResponse(res);
  return data.reply || 'I could not generate a response.';
}

// ---------- Places & Doctors ----------
export async function searchPlaces(query) {
  if (!query.trim()) return [];
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=8&q=${encodeURIComponent(query)}`;
  const response = await fetch(url, { headers: { 'Accept-Language': 'en' } });
  if (!response.ok) throw new Error('Location search is temporarily unavailable.');
  return response.json();
}