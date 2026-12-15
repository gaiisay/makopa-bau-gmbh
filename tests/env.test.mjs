import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";

function validate(overrides) {
  return spawnSync(
    process.execPath,
    ["--input-type=module", "-e", 'await import("./src/env.js")'],
    {
      cwd: new URL("../", import.meta.url),
      encoding: "utf8",
      env: {
        ...process.env,
        SKIP_ENV_VALIDATION: "",
        NODE_ENV: "production",
        DATABASE_URL: "postgres://test:test@localhost:5432/makopa_test",
        PAYLOAD_SECRET: "test-secret-not-for-production-123456789",
        NEXT_PUBLIC_POSTHOG_KEY: "",
        NEXT_PUBLIC_POSTHOG_HOST: "",
        NEXT_PUBLIC_POSTHOG_DISABLED: "false",
        ...overrides,
      },
    },
  );
}
test("production cannot silently omit analytics credentials", () => {
  assert.notEqual(validate({}).status, 0);
});
test("local development starts without optional analytics credentials", () => {
  assert.equal(validate({ NODE_ENV: "development" }).status, 0);
});
test("production can explicitly disable analytics", () => {
  assert.equal(validate({ NEXT_PUBLIC_POSTHOG_DISABLED: "true" }).status, 0);
});
test("production requires valid credentials for the disclosed EU region", () => {
  const credentials = {
    NEXT_PUBLIC_POSTHOG_KEY: "phc_test",
    NEXT_PUBLIC_POSTHOG_HOST: "https://eu.i.posthog.com",
  };
  assert.equal(validate(credentials).status, 0);
  assert.notEqual(
    validate({
      ...credentials,
      NEXT_PUBLIC_POSTHOG_HOST: "https://us.i.posthog.com",
    }).status,
    0,
  );
  assert.notEqual(
    validate({ ...credentials, NEXT_PUBLIC_POSTHOG_KEY: "your_posthog_key" })
      .status,
    0,
  );
});

test("production requires CMS database and a sufficiently long secret", () => {
  const analytics = { NEXT_PUBLIC_POSTHOG_DISABLED: "true" };
  assert.notEqual(validate({ ...analytics, DATABASE_URL: "" }).status, 0);
  assert.notEqual(validate({ ...analytics, PAYLOAD_SECRET: "" }).status, 0);
  assert.notEqual(validate({ ...analytics, PAYLOAD_SECRET: "short" }).status, 0);
});
