import type { Metadata } from 'next';
import { API_BASE_URL } from '@/lib/config';
import type { ApiPolicy, ApiResponse, PolicyType } from '@/lib/types';

/** Page metadata for a policy page, titled from the backend with a static fallback. */
export async function getPolicyMetadata(type: PolicyType, fallbackTitle: string): Promise<Metadata> {
  try {
    const res = await fetch(`${API_BASE_URL}/policy/get/${type}`);
    if (!res.ok) throw new Error(String(res.status));
    const json: ApiResponse<ApiPolicy> = await res.json();
    return { title: `${json.data.title || fallbackTitle} | Zovion Tech` };
  } catch {
    return { title: `${fallbackTitle} | Zovion Tech` };
  }
}
