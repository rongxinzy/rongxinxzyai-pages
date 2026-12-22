export const STAR_ENDPOINT = "https://api.github.com/repos/rongxinzy/RongxinAI";
export const STAR_CACHE_KEY = "rongxin:github-stars:v1";
export const STAR_CACHE_TTL_MS = 10 * 60 * 1000;
export const STAR_FETCH_TIMEOUT_MS = 6000;

interface StarCacheRecord {
  count: number;
  expiresAt: number;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

let memoryCache: StarCacheRecord | null = null;
let inflightRequest: Promise<number | null> | null = null;

function isValidCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function defaultStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
}

export function readCachedStarCount(
  storage: StorageLike | null = defaultStorage(),
  now = Date.now(),
): number | null {
  if (memoryCache && memoryCache.expiresAt > now) {
    return memoryCache.count;
  }
  if (!storage) return null;
  try {
    const raw = storage.getItem(STAR_CACHE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "count" in parsed &&
      "expiresAt" in parsed &&
      isValidCount(parsed.count) &&
      typeof parsed.expiresAt === "number" &&
      Number.isFinite(parsed.expiresAt) &&
      parsed.expiresAt > now
    ) {
      memoryCache = { count: parsed.count, expiresAt: parsed.expiresAt };
      return parsed.count;
    }
  } catch {
    // Ignore storage access or malformed cache entries.
  }
  return null;
}

export function writeCachedStarCount(
  count: number,
  storage: StorageLike | null = defaultStorage(),
  now = Date.now(),
  ttlMs = STAR_CACHE_TTL_MS,
): void {
  if (!isValidCount(count)) return;
  const record: StarCacheRecord = { count, expiresAt: now + ttlMs };
  memoryCache = record;
  if (!storage) return;
  try {
    storage.setItem(STAR_CACHE_KEY, JSON.stringify(record));
  } catch {
    // Ignore quota or privacy mode errors.
  }
}

export function fetchGitHubStarCount(options?: {
  fetchImpl?: typeof fetch;
  storage?: StorageLike | null;
  now?: () => number;
  timeoutMs?: number;
  ttlMs?: number;
}): Promise<number | null> {
  const nowFn = options?.now ?? Date.now;
  const storage = options && "storage" in options ? (options.storage ?? null) : defaultStorage();
  const cached = readCachedStarCount(storage, nowFn());
  if (cached !== null) {
    return Promise.resolve(cached);
  }

  if (inflightRequest) {
    return inflightRequest;
  }

  const fetchImpl = options?.fetchImpl ?? (typeof fetch === "function" ? fetch : null);
  if (!fetchImpl) {
    return Promise.resolve(null);
  }

  const timeoutMs = options?.timeoutMs ?? STAR_FETCH_TIMEOUT_MS;
  const ttlMs = options?.ttlMs ?? STAR_CACHE_TTL_MS;

  const request = (async (): Promise<number | null> => {
    const controller = new AbortController();
    const timer = globalThis.setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(STAR_ENDPOINT, {
        headers: {
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        signal: controller.signal,
      });
      if (!response.ok) return null;
      const payload: unknown = await response.json();
      if (
        typeof payload === "object" &&
        payload !== null &&
        "stargazers_count" in payload &&
        isValidCount(payload.stargazers_count)
      ) {
        writeCachedStarCount(payload.stargazers_count, storage, nowFn(), ttlMs);
        return payload.stargazers_count;
      }
      return null;
    } catch {
      return null;
    } finally {
      globalThis.clearTimeout(timer);
    }
  })();

  inflightRequest = request;
  void request.finally(() => {
    if (inflightRequest === request) {
      inflightRequest = null;
    }
  });
  return request;
}

export function resetStarCountCacheForTests(): void {
  memoryCache = null;
  inflightRequest = null;
}
