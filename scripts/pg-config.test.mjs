import assert from "node:assert/strict";
import { test } from "node:test";
import { isLocalDatabaseUrl, pgPoolConfig, readDatabaseUrl } from "./pg-config.mjs";

test("readDatabaseUrl treats empty and whitespace as unset", () => {
  assert.equal(readDatabaseUrl({}), undefined);
  assert.equal(readDatabaseUrl({ DATABASE_URL: "" }), undefined);
  assert.equal(readDatabaseUrl({ DATABASE_URL: "   " }), undefined);
  assert.equal(readDatabaseUrl({ DATABASE_URL: " postgres://db.example/app " }), "postgres://db.example/app");
});

test("local database hosts skip automatic SSL", () => {
  assert.equal(isLocalDatabaseUrl("postgres://dbenjamin@127.0.0.1:5432/dbenjamin"), true);
  assert.equal(isLocalDatabaseUrl("postgresql://localhost/dbenjamin"), true);
  const local = pgPoolConfig("postgres://dbenjamin:x@127.0.0.1:5432/dbenjamin", {});
  assert.equal(local.ssl, undefined);
});

test("hosted URLs without sslmode enable TLS", () => {
  const supabase = pgPoolConfig(
    "postgresql://postgres.xxxx:secret@aws-0-eu-west-1.pooler.supabase.com:5432/postgres",
    {},
  );
  assert.deepEqual(supabase.ssl, { rejectUnauthorized: true });

  const neon = pgPoolConfig("postgresql://user:pass@ep-example.neon.tech/neondb", {});
  assert.deepEqual(neon.ssl, { rejectUnauthorized: true });
});

test("an explicit sslmode in the URL is left to the driver", () => {
  const required = pgPoolConfig(
    "postgresql://postgres.xxxx:secret@db.xxxx.supabase.co:5432/postgres?sslmode=require",
    {},
  );
  assert.equal(required.ssl, undefined);

  const disabled = pgPoolConfig(
    "postgresql://user:pass@db.example.com:5432/app?sslmode=disable",
    {},
  );
  assert.equal(disabled.ssl, undefined);
});
