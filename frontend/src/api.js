const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:5000/api" : "");

export function getToken() {
  return localStorage.getItem("lifeflow.token");
}

export async function api(path, options = {}) {
  if (!API_URL) {
    throw new Error("VITE_API_URL is not configured. Set it to the deployed API URL ending in /api.");
  }

  const token = getToken();
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
  });

  const text = await response.text();
  const data = text ? JSON.parse(text) : null;
  if (!response.ok) throw new Error(data?.message || "The server request failed");
  return data;
}

export async function login(email, password) {
  return api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
}

export async function register(name, email, password) {
  return api("/auth/register", { method: "POST", body: JSON.stringify({ name, email, password }) });
}
