import type { IngestResponse } from '../types';

const BASE = import.meta.env.VITE_API_BASE as string;

export async function ingest(url: string): Promise<IngestResponse> {
  const r = await fetch(`${BASE}/ingest?url=${encodeURIComponent(url)}`);
  if (!r.ok) throw new Error(`Ingest failed: ${r.status}`);
  return r.json();
}
