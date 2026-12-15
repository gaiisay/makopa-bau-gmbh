import { allowInquiry } from "../src/cms/inquiry-limits";
import assert from "node:assert/strict";
import { handleRentalMcp } from "../src/cms/rental-mcp";
import { createHash, randomBytes } from "node:crypto";
import { test } from "node:test";
import nextEnv from "@next/env";
import { getPayload } from "payload";

nextEnv.loadEnvConfig(process.cwd());
const databaseURL = process.env.CMS_TEST_DATABASE_URL;
if (!databaseURL || !new URL(databaseURL).pathname.endsWith("_test")) {
  throw new Error(
    "Set CMS_TEST_DATABASE_URL to a dedicated PostgreSQL database ending in _test.",
  );
}
process.env.DATABASE_URL = databaseURL;
process.env.PAYLOAD_DB_PUSH = "false";

void test("rental CMS access, validation and publishing against PostgreSQL", async (t) => {
  const { default: config } = await import("../src/payload.config");
  const payload = await getPayload({ config });
  t.after(async () => {
    await payload.destroy();
  });
  const suffix = randomBytes(8).toString("hex");
  await t.test(
    "concurrent rental requests respect the shared email limit",
    async () => {
      const attempts = await Promise.all(
        Array.from({ length: 4 }, () =>
          allowInquiry(payload, suffix, suffix + "@example.test"),
        ),
      );
      assert.equal(attempts.filter(Boolean).length, 3);
    },
  );
  const admin = await payload.create({
    collection: "users",
    context: { bootstrap: true },
    data: {
      email: `admin-${suffix}@example.test`,
      password: randomBytes(24).toString("hex"),
      role: "admin",
    },
  });
  const editor = await payload.create({
    collection: "users",
    overrideAccess: false,
    user: admin,
    data: {
      email: `editor-${suffix}@example.test`,
      password: randomBytes(24).toString("hex"),
      role: "editor",
    },
  });
  const sample = {
    title: "Testgerät",
    code: `TEST-${suffix}`,
    category: "equipment" as const,
    description: "Integration test",
    rentalTerms: "Testbedingungen",
    priceMode: "fixed" as const,
    dayPrice: 45.99,
    availabilityMode: "stock" as const,
    totalQuantity: 3,
    availableQuantity: 2,
    internalNote: "Internal customer reference",
    published: false,
  };
  const rental = await payload.create({
    collection: "rentals",
    overrideAccess: false,
    user: editor,
    data: sample,
  });

  try {
    await t.test("editors can change their own password only", async () => {
      const password = randomBytes(24).toString("hex");
      const options = {
        collection: "users" as const,
        overrideAccess: false,
        user: editor,
        data: { password },
      };
      await payload.update({ ...options, id: editor.id });
      const result = await payload.login({
        collection: "users",
        data: { email: editor.email, password },
      });
      assert.equal(result.user?.id, editor.id);
      await assert.rejects(payload.update({ ...options, id: admin.id }));
    });
    await t.test(
      "anonymous visitors cannot create accounts, even via first-register's bypass",
      async () => {
        await assert.rejects(
          payload.create({
            collection: "users",
            overrideAccess: true,
            data: {
              email: `intruder-${suffix}@example.test`,
              password: randomBytes(24).toString("hex"),
              role: "admin",
            },
          }),
        );
      },
    );
    await t.test("unpublished offers are not public", async () => {
      const result = await payload.find({
        collection: "rentals",
        overrideAccess: false,
        where: { id: { equals: rental.id } },
      });
      assert.equal(result.totalDocs, 0);
    });
    await t.test(
      "anonymous writes and editor account escalation are rejected",
      async () => {
        await assert.rejects(
          payload.update({
            collection: "rentals",
            id: rental.id,
            overrideAccess: false,
            data: { published: true },
          }),
        );
        await assert.rejects(
          payload.update({
            collection: "users",
            id: editor.id,
            overrideAccess: false,
            user: editor,
            data: { role: "admin" },
          }),
        );
        await assert.rejects(
          payload.delete({
            collection: "rentals",
            id: rental.id,
            overrideAccess: false,
            user: editor,
          }),
        );
      },
    );
    await t.test(
      "published offers expose prices but never internal notes or editor identity",
      async () => {
        await payload.update({
          collection: "rentals",
          id: rental.id,
          overrideAccess: false,
          user: editor,
          data: { published: true },
        });
        const result = await payload.findByID({
          collection: "rentals",
          id: rental.id,
          overrideAccess: false,
        });
        assert.equal(result.dayPrice, 45.99);
        assert.equal(result.internalNote, undefined);
        assert.equal(result.updatedBy, undefined);
      },
    );
    await t.test(
      "on-request offers keep saved prices and stock out of public responses",
      async () => {
        const offer = {
          collection: "rentals" as const,
          id: rental.id,
          overrideAccess: false,
        };
        await payload.update({
          ...offer,
          user: editor,
          data: { priceMode: "on_request", availabilityMode: "on_request" },
        });
        const result = await payload.findByID(offer);
        assert.equal(result.dayPrice, undefined);
        assert.equal(result.availableQuantity, undefined);
        const restored = await payload.update({
          ...offer,
          user: editor,
          data: { priceMode: "fixed", availabilityMode: "stock" },
        });
        assert.equal(restored.dayPrice, 45.99);
        assert.equal(restored.availableQuantity, 2);
      },
    );
    await t.test(
      "partial updates validate against the existing stock and price mode",
      async () => {
        for (const data of [
          { availableQuantity: 4 },
          { availableQuantity: -1 },
          { availableQuantity: 0.5 },
          { totalQuantity: 1 },
          { dayPrice: null },
          { dayPrice: 12.345 },
        ]) {
          await assert.rejects(
            payload.update({
              collection: "rentals",
              id: rental.id,
              overrideAccess: false,
              user: editor,
              data,
            }),
          );
        }
      },
    );
    await t.test(
      "status edits persist immediately and create attributable history",
      async () => {
        await payload.update({
          collection: "rentals",
          id: rental.id,
          overrideAccess: false,
          user: editor,
          data: {
            availableQuantity: 0,
            expectedAvailableDate: "2020-01-01T12:00:00.000Z",
          },
        });
        const latest = await payload.findByID({
          collection: "rentals",
          id: rental.id,
          overrideAccess: false,
          user: editor,
          depth: 0,
        });
        assert.equal(latest.availableQuantity, 0);
        assert.equal(latest.updatedBy, editor.id);
        const versions = await payload.findVersions({
          collection: "rentals",
          overrideAccess: false,
          user: editor,
          where: { parent: { equals: rental.id } },
        });
        assert.ok(versions.totalDocs >= 3);
        await assert.rejects(
          payload.findVersions({
            collection: "rentals",
            overrideAccess: false,
          }),
        );
      },
    );
    await t.test(
      "unpublishing removes an existing offer from public reads",
      async () => {
        await payload.update({
          collection: "rentals",
          id: rental.id,
          overrideAccess: false,
          user: editor,
          data: { published: false },
        });
        const result = await payload.find({
          collection: "rentals",
          overrideAccess: false,
          where: { id: { equals: rental.id } },
        });
        assert.equal(result.totalDocs, 0);
      },
    );
    await t.test(
      "Codex previews changes and applies a relative stock edit once",
      async () => {
        const token = randomBytes(32).toString("hex");
        process.env.CMS_ADMIN_EMAIL = admin.email;
        process.env.RENTAL_MCP_TOKEN_SHA256 = createHash("sha256")
          .update(token)
          .digest("hex");
        async function call(name: string, args: Record<string, unknown>) {
          const response = await handleRentalMcp(
            new Request("http://localhost/api/mcp", {
              method: "POST",
              headers: {
                authorization: `Bearer ${token}`,
                accept: "application/json, text/event-stream",
                "content-type": "application/json",
              },
              body: JSON.stringify({
                jsonrpc: "2.0",
                method: "tools/call",
                id: 1,
                params: { name, arguments: args },
              }),
            }),
            () => Promise.resolve(payload),
          );
          assert.equal(response.status, 200);
          const body = (await response.json()) as {
            result: { content: [{ text: string }]; isError?: boolean };
          };
          return body.result;
        }
        const found = await call("angebote_suchen", { query: sample.code });
        assert.match(found.content[0].text, /Testgerät/);
        assert.doesNotMatch(found.content[0].text, /internalNote|updatedBy/);
        const before = await payload.findByID({
          collection: "rentals",
          id: rental.id,
        });
        const delta = before.availableQuantity > 0 ? -1 : 1;
        const args = { code: sample.code, changes: { delta } };
        const preview = await call("angebot_aendern", args);
        assert.ok(!preview.isError, preview.content[0].text);
        const { bestaetigung } = JSON.parse(preview.content[0].text) as {
          bestaetigung: string;
        };
        assert.ok(bestaetigung);
        const results = await Promise.all(
          [1, 2].map(() => call("angebot_aendern", { ...args, bestaetigung })),
        );
        assert.equal(
          results.filter((r) => !r.isError).length,
          1,
          JSON.stringify(results),
        );
        const after = await payload.findByID({
          collection: "rentals",
          id: rental.id,
          depth: 0,
        });
        assert.equal(after.availableQuantity, before.availableQuantity + delta);
        assert.equal(after.changeSource, "Codex");
        assert.equal(after.updatedBy, admin.id);
        assert.equal(after.published, false);
        delete process.env.RENTAL_MCP_TOKEN_SHA256;
        const disabled = await handleRentalMcp(
          new Request("http://localhost/api/mcp"),
          () => Promise.resolve(payload),
        );
        assert.equal(disabled.status, 404);
      },
    );
  } finally {
    await payload.delete({ collection: "rentals", id: rental.id });
    await payload.delete({ collection: "users", id: editor.id });
    await payload.delete({ collection: "users", id: admin.id });
  }
});
