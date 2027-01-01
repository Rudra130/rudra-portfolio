/** Bounded per-process guard. Multi-instance deployments also need a gateway limit. */
export function createLimiter(max = 12, windowMs = 60_000) {
  const requests = new Map<string, { count: number; until: number }>();
  return (key: string, now = Date.now()) => {
    const bucket = requests.get(key);
    if (bucket && bucket.until > now) {
      if (bucket.count >= max) return Math.ceil((bucket.until - now) / 1000);
      bucket.count += 1;
      return 0;
    }
    if (requests.size >= 4096) {
      for (const [id, value] of requests) {
        if (value.until <= now) requests.delete(id);
      }
      if (requests.size >= 4096) return Math.ceil(windowMs / 1000);
    }
    requests.set(key, { count: 1, until: now + windowMs });
    return 0;
  };
}
