import assert from "node:assert/strict";
import { test } from "node:test";
import { parseConsent, CONSENT_DAYS } from "../src/lib/consent.ts";

const now = Date.now();
const consent = {
  version: 1,
  savedAt: now,
  analytics: true,
  replay: false,
  maps: false,
};

test("only explicit, complete, current choices grant consent", () => {
  assert.deepEqual(parseConsent(JSON.stringify(consent), now), consent);
  for (const raw of [
    null,
    "",
    "broken",
    "null",
    "true",
    "{}",
    JSON.stringify({ ...consent, replay: "false" }),
    JSON.stringify({ ...consent, version: 2 }),
    JSON.stringify({ ...consent, savedAt: now + 1 }),
  ]) {
    assert.equal(parseConsent(raw, now), null);
  }
});

test("consent expires at 180 days, including previously accepted choices", () => {
  const expiry = now + CONSENT_DAYS * 24 * 60 * 60 * 1000;
  assert.deepEqual(parseConsent(JSON.stringify(consent), expiry - 1), consent);
  assert.equal(parseConsent(JSON.stringify(consent), expiry), null);
});

test("analytics, replays and maps can be granted independently", () => {
  const replayOnly = { ...consent, analytics: false, replay: true };
  assert.deepEqual(parseConsent(JSON.stringify(replayOnly), now), replayOnly);
  const mapsOnly = { ...consent, analytics: false, maps: true };
  assert.deepEqual(parseConsent(JSON.stringify(mapsOnly), now), mapsOnly);
});
