export interface WeddingStats {
  lifafa_count: number;
  total_inr: number;
  last_logged_at: string | null;
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function rand(seed: number, min: number, max: number): number {
  const x = Math.sin(seed) * 10000;
  const frac = x - Math.floor(x);
  return Math.floor(min + frac * (max - min + 1));
}

export function statsFor(weddingId: string): WeddingStats {
  const h = hash(weddingId);
  const lifafa_count = rand(h, 18, 240);
  const avgPerLifafa = rand(h ^ 0x9e3779b9, 1100, 5100);
  const total_inr = lifafa_count * avgPerLifafa;
  const hoursAgo = rand(h ^ 0x12345, 0, 72);
  const last_logged_at = new Date(Date.now() - hoursAgo * 60 * 60 * 1000).toISOString();
  return { lifafa_count, total_inr, last_logged_at };
}
