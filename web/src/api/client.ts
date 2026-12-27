const base = (import.meta.env.VITE_API_URL || 'http://localhost:4000').replace(/\/$/, '');

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${base}${path}`, {
    ...options,
    headers: { 'content-type': 'application/json', ...options.headers },
  });
  const value = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(value.error || `API request failed (${response.status})`);
  return value as T;
}

export const apiUrl = base;
export const post = (data: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(data) });
export const patch = (data: unknown): RequestInit => ({ method: 'PATCH', body: JSON.stringify(data) });
