import nextEnv from "@next/env";
nextEnv.loadEnvConfig(process.cwd());

const email = process.env.CMS_ADMIN_EMAIL ?? "verwaltung@makopa.de";
const password = process.env.CMS_ADMIN_PASSWORD;
if (!password || password.length < 16) {
  throw new Error(
    "Set CMS_ADMIN_PASSWORD (at least 16 characters) before bootstrapping.",
  );
}
const { default: config } = await import("../src/payload.config");
const { getPayload } = await import("payload");
const payload = await getPayload({ config });
try {
  const existing = await payload.count({ collection: "users" });
  if (existing.totalDocs !== 0)
    throw new Error("Users already exist. Manage accounts through /admin.");
  await payload.create({
    collection: "users",
    context: { bootstrap: true },
    data: { email, password, role: "admin" },
  });
  console.info("Administrator created. Sign in at /admin/login.");
} finally {
  await payload.destroy();
}

process.exit(0);
