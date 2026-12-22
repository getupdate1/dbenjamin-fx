// @ts-check
/**
 * Shared Postgres connection settings for hosted databases (Supabase, Neon, or
 * any other Postgres) and the local fallback.
 *
 * `DATABASE_URL` is the only required production switch. An empty or whitespace
 * value is treated as unset so the app stays on embedded PGLite.
 *
 * Hosted providers almost always require TLS. If the URL does not already set
 * `sslmode`, remote hosts get SSL automatically. Local sockets stay plain.
 */

/**
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {string | undefined}
 */
export function readDatabaseUrl(env = process.env) {
  const raw = env.DATABASE_URL;
  if (typeof raw !== "string") return undefined;
  const trimmed = raw.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * @param {string} connectionString
 * @returns {boolean}
 */
export function isLocalDatabaseUrl(connectionString) {
  try {
    const normalized = connectionString.replace(/^postgres(ql)?:/i, "http:");
    const host = new URL(normalized).hostname.replace(/^\[|\]$/g, "").toLowerCase();
    return host === "localhost" || host === "127.0.0.1" || host === "::1";
  } catch {
    return false;
  }
}

/**
 * @param {string} connectionString
 * @returns {boolean}
 */
function urlSetsSslMode(connectionString) {
  try {
    const normalized = connectionString.replace(/^postgres(ql)?:/i, "http:");
    return new URL(normalized).searchParams.has("sslmode");
  } catch {
    return /(?:^|[?&])sslmode=/i.test(connectionString);
  }
}

/**
 * @param {string} connectionString
 * @returns {boolean}
 */
function urlDisablesSsl(connectionString) {
  try {
    const normalized = connectionString.replace(/^postgres(ql)?:/i, "http:");
    return new URL(normalized).searchParams.get("sslmode") === "disable";
  } catch {
    return /(?:^|[?&])sslmode=disable(?:&|$)/i.test(connectionString);
  }
}

/**
 * Pool options for `pg`. Safe to spread into `new Pool(...)`.
 *
 * @param {string} connectionString
 * @param {NodeJS.ProcessEnv} [env]
 * @returns {{
 *   connectionString: string,
 *   max: number,
 *   idleTimeoutMillis: number,
 *   connectionTimeoutMillis: number,
 *   ssl?: { rejectUnauthorized: boolean },
 * }}
 */
export function pgPoolConfig(connectionString, env = process.env) {
  const maxRaw = Number(env.PG_POOL_MAX);
  const max = Number.isFinite(maxRaw) && maxRaw > 0 ? Math.floor(maxRaw) : 5;
  /** @type {{
   *   connectionString: string,
   *   max: number,
   *   idleTimeoutMillis: number,
   *   connectionTimeoutMillis: number,
   *   ssl?: { rejectUnauthorized: boolean },
   * }} */
  const config = {
    connectionString,
    max,
    idleTimeoutMillis: 10_000,
    connectionTimeoutMillis: 10_000,
  };

  const sslDisabled = env.PGSSLMODE === "disable" || urlDisablesSsl(connectionString);
  if (!isLocalDatabaseUrl(connectionString) && !sslDisabled && !urlSetsSslMode(connectionString)) {
    config.ssl = { rejectUnauthorized: env.PGSSL_REJECT_UNAUTHORIZED !== "false" };
  }
  return config;
}
