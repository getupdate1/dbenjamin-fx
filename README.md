# D.BENJAMIN FX

Global market intelligence site: public research pages, a live indicative quote board, client sign-up, inquiries, and an admin desk.

The app talks to Postgres through `DATABASE_URL`. When that variable is unset, it falls back to an embedded PGLite database so local preview still works. No Supabase client SDK is required — Supabase is used as hosted Postgres.

## Local preview

```bash
npm install
npm run dev
```

Leave `DATABASE_URL` unset for the embedded fallback.

## Production environment

Set these on the host (Vercel or similar). Do not commit them.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes, in production | Postgres connection string. For Supabase, copy the URI from **Project Settings → Database**. Prefer the **direct** connection or the **session** pooler on port `5432`. The transaction pooler on port `6543` is a poor fit for this app. |
| `BETTER_AUTH_SECRET` | Yes, in production | Secret used to sign sessions. Use a long random string. |
| `BETTER_AUTH_URL` | Yes, in production | Public site origin, for example `https://www.example.com`. |
| `DESK_ADMIN_EMAILS` | No | Comma-separated admin emails. Defaults to `desk@dbenjamin.fx`. |
| `GROK_AUTH_ISSUER` | No | Grok auth broker issuer, if Google / X sign-in is provisioned by the host. |
| `GROK_AUTH_CLIENT_ID` | No | Broker client id for Google / X sign-in. |
| `GROK_AUTH_CLIENT_SECRET` | No | Broker client secret for Google / X sign-in. |
| `PG_POOL_MAX` | No | Max Postgres pool size. Defaults to `5`. |
| `PGSSLMODE` | No | Set to `disable` only for a local Postgres that has TLS turned off. Hosted URLs without `sslmode` get TLS automatically. |
| `PGSSL_REJECT_UNAUTHORIZED` | No | Set to `false` only if the host uses a certificate the runtime cannot verify. |

Email-and-password sign-up works with `DATABASE_URL`, `BETTER_AUTH_SECRET`, and `BETTER_AUTH_URL`. Google and X buttons need the `GROK_AUTH_*` values from the host.

### Supabase

1. Create or open the project in the Supabase organisation.
2. Copy the database URI. If the password contains reserved characters, URL-encode them.
3. Set `DATABASE_URL` to that URI.
4. Deploy, or run `npm run build`. The build applies `migrations/*.sql`. The running app also applies any pending files on first query.

The schema creates Better Auth tables plus `profiles`, `inquiries`, and `staff`. Row data stays in Postgres; the browser never receives the connection string.

## Admin desk

Register with an admin email (`desk@dbenjamin.fx` unless `DESK_ADMIN_EMAILS` is set), complete the phone verification step, then open `/admin`.
