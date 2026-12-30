export const API_BASE = import.meta.env.VITE_API_BASE || "";

export async function fetchPortfolio() {
  const res = await fetch(`${API_BASE}/api/portfolio`, {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) {
    throw new Error(`Portfolio API returned ${res.status}`);
  }
  return res.json();
}

export async function submitContactMessage(payload) {
  const res = await fetch(`${API_BASE}/api/contact`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}
