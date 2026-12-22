const GITHUB_REPO_URL = "https://api.github.com/repos/rongxinzy/RongxinAI";
const SUCCESS_CACHE_CONTROL =
  "public, max-age=300, s-maxage=300, stale-while-revalidate=86400";

type GitHubEnv = {
  GITHUB_TOKEN?: string;
};

type GitHubRequestContext = {
  env?: GitHubEnv;
};

type GitHubStatsPayload = {
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
};

function json(data: unknown, init: ResponseInit = {}): Response {
  const headers = new Headers(init.headers);
  headers.set("content-type", "application/json; charset=utf-8");
  headers.set(
    "cache-control",
    init.status && init.status >= 400 ? "no-store" : SUCCESS_CACHE_CONTROL,
  );

  return new Response(JSON.stringify(data), { ...init, headers });
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function extractGitHubStats(payload: unknown): GitHubStatsPayload {
  if (typeof payload !== "object" || payload === null) {
    throw new Error("GitHub repository payload is invalid.");
  }

  const record = payload as Record<string, unknown>;
  const { stargazers_count, forks_count, updated_at } = record;

  if (
    !isNonNegativeInteger(stargazers_count) ||
    !isNonNegativeInteger(forks_count) ||
    typeof updated_at !== "string" ||
    updated_at.trim().length === 0
  ) {
    throw new Error("GitHub repository payload is missing required fields.");
  }

  return {
    stargazers_count,
    forks_count,
    updated_at,
  };
}

export async function onRequestGet(
  context?: GitHubRequestContext,
): Promise<Response> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "rongxzyai-pages",
    };

    const token = context?.env?.GITHUB_TOKEN?.trim();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(GITHUB_REPO_URL, { headers });
    if (!response.ok) {
      throw new Error(`GitHub API responded with ${response.status}.`);
    }

    const stats = extractGitHubStats(await response.json());
    return json(stats);
  } catch {
    return json(
      { error: "Unable to load GitHub repository stats." },
      { status: 502 },
    );
  }
}
