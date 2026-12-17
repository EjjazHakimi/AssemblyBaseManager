export const API_BASE = 'http://127.0.0.1:8000/api';
export const STORAGE_BASE = 'http://127.0.0.1:8000/storage';

async function parseJsonOrThrow(res, fallbackMessage) {
  const isJson = res.headers.get('content-type')?.includes('application/json');
  const payload = isJson ? await res.json() : null;

  if (!res.ok) {
    throw payload || new Error(`${fallbackMessage} (${res.status})`);
  }

  return payload;
}

// --- Users CRUD ---

export async function fetchUsers() {
  const res = await fetch(`${API_BASE}/users`, {
    headers: { Accept: 'application/json' },
  });
  return parseJsonOrThrow(res, 'Failed to fetch users');
}

export async function createUser({ name, email, password }) {
  const res = await fetch(`${API_BASE}/users`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, password }),
  });
  return parseJsonOrThrow(res, 'Failed to create user');
}

export async function updateUser(userID, payload) {
  const res = await fetch(`${API_BASE}/users/${userID}`, {
    method: 'PUT',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });
  return parseJsonOrThrow(res, 'Failed to update user');
}

export async function deleteUser(userID) {
  const res = await fetch(`${API_BASE}/users/${userID}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok && res.status !== 204) {
    throw new Error(`Failed to delete user (${res.status})`);
  }
}

// --- Kits CRUD ---

export async function fetchKits() {
  const res = await fetch(`${API_BASE}/kits`, {
    headers: { Accept: 'application/json' },
  });
  return parseJsonOrThrow(res, 'Failed to fetch kits');
}

export async function createKit({ userID, kitName, kitClass, imageFile }) {
  const formData = new FormData();
  formData.append('userID', userID);
  formData.append('kitName', kitName);
  formData.append('kitClass', kitClass);
  if (imageFile) {
    formData.append('kitImagePath', imageFile);
  }

  const res = await fetch(`${API_BASE}/kits`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
  return parseJsonOrThrow(res, 'Failed to create kit');
}

export async function updateKit(kitID, { kitName, kitClass, imageFile }) {
  const formData = new FormData();
  formData.append('_method', 'PUT');
  formData.append('kitName', kitName);
  formData.append('kitClass', kitClass);
  if (imageFile) {
    formData.append('kitImagePath', imageFile);
  }

  const res = await fetch(`${API_BASE}/kits/${kitID}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: formData,
  });
  return parseJsonOrThrow(res, 'Failed to update kit');
}

export async function deleteKit(kitID) {
  const res = await fetch(`${API_BASE}/kits/${kitID}`, {
    method: 'DELETE',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok && res.status !== 204) {
    throw new Error(`Failed to delete kit (${res.status})`);
  }
}