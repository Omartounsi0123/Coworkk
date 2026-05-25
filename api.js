// api.js
// Must match vite.config.js proxy key exactly: "/Cowork-api"
const API_BASE = "/Cowork-api/Cowork/api.php";

/* ---------------- Token ---------------- */
export function getToken() {
  return localStorage.getItem("token");
}

export function setToken(token) {
  if (token) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
}

/* ---------------- User ---------------- */
export function getUser() {
  const raw = localStorage.getItem("user");
  try {
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setUser(user) {
  if (user) localStorage.setItem("user", JSON.stringify(user));
  else localStorage.removeItem("user");
}

export function logout() {
  setToken(null);
  setUser(null);
}

/* ---------------- API ---------------- */
export async function api(path, { method = "GET", body } = {}) {
  const headers = {};

  // Only set Content-Type when sending a body (avoids preflight for GET)
  if (body !== undefined && body !== null) {
    headers["Content-Type"] = "application/json";
  }

  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}?path=${encodeURIComponent(path)}`, {
    method,
    headers,
    body: body !== undefined && body !== null ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();

  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = { raw: text };
  }

  if (!res.ok) throw new Error(data?.error || `HTTP ${res.status}`);
  return data;
}