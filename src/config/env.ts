/**
 * Central access point for build-time environment variables.
 * Values are validated once so a misconfigured deployment fails loudly
 * instead of shipping a broken "Visit MSStack" link.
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
  msstackUrl: readUrl("VITE_MSSTACK_URL", "http://localhost:5174"), //incomming
  siteUrl: readUrl("VITE_SITE_URL", "http://localhost:5173"),
} as const;
