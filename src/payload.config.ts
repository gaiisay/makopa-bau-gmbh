import { cmsMail } from "./cms/mail";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { de } from "@payloadcms/translations/languages/de";
import { buildConfig } from "payload";
import sharp from "sharp";
import { Media, Rentals, Users } from "./cms/collections";

const dirname = path.dirname(fileURLToPath(import.meta.url));

if (process.env.VERCEL && !process.env.BLOB_READ_WRITE_TOKEN) {
  throw new Error(
    "BLOB_READ_WRITE_TOKEN is required on Vercel for permanent rental image storage.",
  );
}

export default buildConfig({
  serverURL:
    process.env.CMS_SERVER_URL ??
    (process.env.VERCEL_ENV === "production"
      ? "https://www.makopa.de"
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : ""),
  email: cmsMail(process.env),
  admin: {
    user: "users",
    theme: "light",
    components: {
      graphics: { Logo: "/cms/brand#Brand", Icon: "/cms/brand#Brand" },
    },
    importMap: { baseDir: dirname },
    meta: { titleSuffix: "– Makopa Verwaltung" },
  },
  collections: [Users, Media, Rentals],
  secret: process.env.PAYLOAD_SECRET ?? "",
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL ?? "",
      max: process.env.VERCEL ? 2 : 5,
      connectionTimeoutMillis: 8000,
    },
    migrationDir: path.resolve(dirname, "migrations"),
    push:
      process.env.NODE_ENV !== "production" &&
      process.env.PAYLOAD_DB_PUSH !== "false",
  }),
  sharp,
  i18n: { fallbackLanguage: "de", supportedLanguages: { de } },
  typescript: { outputFile: path.resolve(dirname, "payload-types.ts") },
  graphQL: { disable: true },
  upload: { limits: { fileSize: 4_000_000 } },
  plugins: [
    vercelBlobStorage({
      collections: { media: true },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      alwaysInsertFields: true,
    }),
  ],
});
