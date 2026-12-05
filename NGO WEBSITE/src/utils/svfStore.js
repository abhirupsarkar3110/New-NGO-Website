const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
const TOKEN_KEY = 'svf_admin_token_v1';

const FALLBACK_PAYMENT_CONFIG = {
  upiId: 'sampooranfoundation@sbi',
  payeeName: 'Sampooran-Vikash Foundation',
  accountName: 'Sampooran-Vikash Foundation',
  accountNumber: '000000000000',
  ifsc: 'SBIN0000000',
  bankName: 'State Bank of India',
  branch: 'Patna, Bihar',
  paymentPortalUrl: 'https://pages.razorpay.com/sampooran-vikash-foundation'
};

function authHeaders() {
  const token = sessionStorage.getItem(TOKEN_KEY) || '';
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  };
}

// --- Admin Auth ---
export function isAdminAuthenticated() {
  return Boolean(sessionStorage.getItem(TOKEN_KEY));
}

export async function loginAdmin(email, password) {
  const res = await fetch(`${API_BASE}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  if (!res.ok) return false;
  const data = await res.json();
  sessionStorage.setItem(TOKEN_KEY, data.token);
  return true;
}

export function logoutAdmin() {
  sessionStorage.removeItem(TOKEN_KEY);
}

// --- Donations ---
export async function getDonations() {
  const res = await fetch(`${API_BASE}/donations`, {
    headers: authHeaders()
  });
  if (res.status === 401) {
    logoutAdmin();
    throw new Error('Session expired. Please sign in again.');
  }
  if (!res.ok) throw new Error('Failed to load donations from database.');
  return res.json();
}

export async function addDonation(entry) {
  const res = await fetch(`${API_BASE}/donations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry)
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || 'Could not record donation.');
  }
  return res.json();
}

export async function updateDonationStatus(id, status) {
  const res = await fetch(`${API_BASE}/donations/${id}/status`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status })
  });
  if (!res.ok) throw new Error('Failed to update donation status.');
  return res.json();
}

export async function deleteDonation(id) {
  const res = await fetch(`${API_BASE}/donations/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
  if (!res.ok) throw new Error('Failed to delete donation.');
  return res.json();
}

// --- Projects ---
export async function getProjects() {
  const res = await fetch(`${API_BASE}/projects`);
  if (!res.ok) throw new Error('Failed to fetch projects.');
  return res.json();
}

export async function addProject(project) {
  const res = await fetch(`${API_BASE}/projects`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(project)
  });
  if (!res.ok) throw new Error('Failed to add project.');
  return res.json();
}

export async function toggleProjectStatus(id) {
  const res = await fetch(`${API_BASE}/projects/${id}/toggle`, {
    method: 'PATCH',
    headers: authHeaders()
  });
  if (!res.ok) throw new Error('Failed to update project status.');
  return res.json();
}

export async function deleteProject(id) {
  const res = await fetch(`${API_BASE}/projects/${id}`, {
    method: 'DELETE',
    headers: authHeaders()
  });
  if (!res.ok) throw new Error('Failed to delete project.');
  return res.json();
}

// --- Payment Settings ---
export async function getPaymentConfig() {
  try {
    const res = await fetch(`${API_BASE}/payment-config`);
    if (!res.ok) return FALLBACK_PAYMENT_CONFIG;
    return res.json();
  } catch {
    return FALLBACK_PAYMENT_CONFIG;
  }
}

export async function savePaymentConfig(config) {
  const res = await fetch(`${API_BASE}/payment-config`, {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(config)
  });
  if (!res.ok) throw new Error('Failed to save payment settings.');
  return res.json();
}