/**
 * Central access point for build-time environment variables.
 * Configured URLs are validated once instead of reaching the UI malformed.
 */
function readUrl(name: keyof ImportMetaEnv, fallback: string): string {
  const raw = import.meta.env[name]?.trim();

  if (!raw) {
    if (import.meta.env.PROD) {
      throw new Error(
        `Missing required environment variable ${name}. See .env.example.`,
      );
    }
    return fallback;
  }

  return parseUrl(name, raw);
}

function readOptionalUrl(name: keyof ImportMetaEnv): string | undefined {
  const raw = import.meta.env[name]?.trim();
  return raw ? parseUrl(name, raw) : undefined;
}

function parseUrl(name: keyof ImportMetaEnv, raw: string): string {
  try {
    const url = new URL(raw);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("unsupported protocol");
    }
    return url.toString().replace(/\/$/, "");
  } catch {
    throw new Error(
      `Environment variable ${name} must be an absolute http(s) URL. Received "${raw}".`,
    );
  }
}

export const env = {
  msstackUrl: readOptionalUrl("VITE_MSSTACK_URL"),
  siteUrl: readUrl("VITE_SITE_URL", "http://localhost:5173"),
} as const;
