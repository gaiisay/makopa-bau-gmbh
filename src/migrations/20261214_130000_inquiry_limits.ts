import {
  type MigrateUpArgs,
  type MigrateDownArgs,
  sql,
} from "@payloadcms/db-postgres";
export async function up({ db }: MigrateUpArgs) {
  await db.execute(sql`CREATE TABLE rental_inquiry_limits (
  bucket text PRIMARY KEY, expires_at timestamptz NOT NULL, hits integer NOT NULL
 ); CREATE INDEX rental_limits_expiry ON rental_inquiry_limits (expires_at);`);
}
export async function down({ db }: MigrateDownArgs) {
  await db.execute(sql`DROP TABLE rental_inquiry_limits;`);
}
