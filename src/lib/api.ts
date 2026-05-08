import { supabase } from './supabase';

const RAW_BASE = process.env.EXPO_PUBLIC_API_URL ?? '';
const BASE = RAW_BASE.replace(/\/+$/, '');

if (!BASE) {
  console.warn('[api] EXPO_PUBLIC_API_URL is not set — API calls will fail.');
} else {
  console.log('[api] base URL:', BASE);
}

async function authHeaders(): Promise<Record<string, string>> {
  const {
    data: { session },
    error,
  } = await supabase.auth.getSession();
  if (error) {
    console.warn('[api] getSession error:', error.message);
  }
  if (!session?.access_token) {
    console.warn('[api] no active session — user not signed in');
    throw new Error('Not signed in');
  }
  return { Authorization: `Bearer ${session.access_token}` };
}

async function parseError(res: Response): Promise<string> {
  let bodyText = '';
  try {
    bodyText = await res.text();
    const body = JSON.parse(bodyText);
    if (typeof body?.detail === 'string') return body.detail;
  } catch {
    // not JSON — fall through
  }
  return bodyText || `HTTP ${res.status} ${res.statusText || ''}`.trim();
}

export async function apiGet<T>(path: string): Promise<T> {
  const url = `${BASE}${path}`;
  console.log('[api] GET', url);
  let res: Response;
  try {
    res = await fetch(url, { headers: await authHeaders() });
  } catch (e: any) {
    console.error('[api] GET network error:', url, e?.message ?? e);
    throw new Error(`Network error: ${e?.message ?? 'fetch failed'}`);
  }
  console.log('[api] GET', url, '→', res.status);
  if (!res.ok) {
    const detail = await parseError(res);
    console.error('[api] GET fail body:', detail);
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}

export async function apiPostMultipart<T>(
  path: string,
  fields: Record<string, string>,
  file: { uri: string; name: string; type: string }
): Promise<T> {
  const url = `${BASE}${path}`;
  console.log('[api] POST(multipart)', url, fields);
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  // React Native FormData accepts { uri, name, type } objects.
  form.append('file', {
    uri: file.uri,
    name: file.name,
    type: file.type,
  } as unknown as Blob);

  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { ...(await authHeaders()) },
      body: form as unknown as BodyInit,
    });
  } catch (e: any) {
    console.error('[api] POST(multipart) network error:', url, e?.message ?? e);
    throw new Error(`Network error: ${e?.message ?? 'fetch failed'}`);
  }
  console.log('[api] POST(multipart)', url, '→', res.status);
  if (!res.ok) {
    const detail = await parseError(res);
    console.error('[api] POST(multipart) fail body:', detail);
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
  const url = `${BASE}${path}`;
  console.log('[api] POST', url, body);
  let res: Response;
  try {
    res = await fetch(url, {
      method: 'POST',
      headers: { ...(await authHeaders()), 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
  } catch (e: any) {
    console.error('[api] POST network error:', url, e?.message ?? e);
    throw new Error(`Network error: ${e?.message ?? 'fetch failed'}`);
  }
  console.log('[api] POST', url, '→', res.status);
  if (!res.ok) {
    const detail = await parseError(res);
    console.error('[api] POST fail body:', detail);
    throw new Error(detail);
  }
  return res.json() as Promise<T>;
}
