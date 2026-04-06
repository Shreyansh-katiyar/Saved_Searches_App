const API_BASE = '/api/saved-searches';

const handleResponse = async (res) => {
  const body = await res.json();
  if (!res.ok) {
    const error = body?.error || body?.message || 'Request failed';
    throw new Error(error);
  }
  return body;
};

export const fetchSavedSearches = async () => {
  const res = await fetch(API_BASE);
  return handleResponse(res);
};

export const createSavedSearch = async (payload) => {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
};

export const runSavedSearch = async (id) => {
  const res = await fetch(`${API_BASE}/${id}/run`, {
    method: 'POST',
  });
  return handleResponse(res);
};
