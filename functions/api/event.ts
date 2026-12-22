const MAX_PAYLOAD_BYTES = 512;
const MAX_PATH_LENGTH = 200;

const ALLOWED_EVENTS = new Set(["cta_click"]);
const ALLOWED_TARGETS = new Set([
  "github_star",
  "github_repo",
  "installer_download",
  "live_demo",
]);
const ALLOWED_LOCALES = new Set(["zh-CN", "en"]);
const ALLOWED_KEYS = new Set(["event", "target", "path", "locale"]);
const SAFE_RELATIVE_PATH_RE = /^\/[a-zA-Z0-9/._-]{0,199}$/;

type EventRequestContext = {
  request: Request;
};

type ValidatedEvent = {
  event: string;
  target: string;
  path: string;
  locale: string;
};

function badRequest(message = "Invalid event payload."): Response {
  return new Response(JSON.stringify({ error: message }), {
    status: 400,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

function isValidRelativePath(value: unknown): value is string {
  if (typeof value !== "string") return false;
  if (value.length === 0 || value.length > MAX_PATH_LENGTH) return false;
  if (!SAFE_RELATIVE_PATH_RE.test(value)) return false;
  if (value.includes("..") || value.includes("//")) return false;
  return true;
}

function validateEventPayload(payload: unknown): ValidatedEvent | null {
  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return null;
  }

  const record = payload as Record<string, unknown>;
  const keys = Object.keys(record);
  if (keys.length !== ALLOWED_KEYS.size || keys.some((key) => !ALLOWED_KEYS.has(key))) {
    return null;
  }

  const { event, target, path, locale } = record;
  if (
    typeof event !== "string" ||
    !ALLOWED_EVENTS.has(event) ||
    typeof target !== "string" ||
    !ALLOWED_TARGETS.has(target) ||
    typeof locale !== "string" ||
    !ALLOWED_LOCALES.has(locale) ||
    !isValidRelativePath(path)
  ) {
    return null;
  }

  return { event, target, path, locale };
}

export async function onRequestPost(
  context: EventRequestContext,
): Promise<Response> {
  const { request } = context;

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const contentLength = Number(contentLengthHeader);
    if (!Number.isFinite(contentLength) || contentLength < 0 || contentLength > MAX_PAYLOAD_BYTES) {
      return badRequest("Event payload exceeds size limit.");
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return badRequest();
  }

  const byteLength = new TextEncoder().encode(rawBody).length;
  if (byteLength === 0 || byteLength > MAX_PAYLOAD_BYTES) {
    return badRequest("Event payload exceeds size limit.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return badRequest();
  }

  const validated = validateEventPayload(parsed);
  if (!validated) {
    return badRequest();
  }

  return new Response(null, {
    status: 204,
    headers: {
      "cache-control": "no-store",
    },
  });
}
