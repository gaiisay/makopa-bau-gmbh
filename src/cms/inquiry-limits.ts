import { createHmac } from "node:crypto";
import type { Payload } from "payload";
import { sql } from "@payloadcms/db-postgres";

// Shared across serverless instances. Never store form fields or raw addresses.
export async function allowInquiry(
  payload: Payload,
  ip: string,
  email: string,
) {
  const db = payload.db.drizzle;
  await db.execute(
    sql`DELETE FROM rental_inquiry_limits WHERE expires_at <= now()`,
  );
  for (const [key, max] of [
    [`ip:${ip}`, 10],
    [`mail:${email.toLowerCase()}`, 3],
  ] as const) {
    const bucket = createHmac("sha256", payload.secret)
      .update(key)
      .digest("hex");
    const result =
      await db.execute(sql`INSERT INTO rental_inquiry_limits (bucket,expires_at,hits)
 VALUES (${bucket}, now()+interval '15 minutes',1)
 ON CONFLICT(bucket) DO UPDATE SET hits=rental_inquiry_limits.hits+1
 WHERE rental_inquiry_limits.hits < ${max} RETURNING hits`);
    if (!result.rows.length) return false;
  }
  return true;
}
