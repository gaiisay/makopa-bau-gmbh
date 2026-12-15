import {
  type MigrateUpArgs,
  type MigrateDownArgs,
  sql,
} from "@payloadcms/db-postgres";

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "rentals" ADD COLUMN "change_source" varchar;
  ALTER TABLE "_rentals_v" ADD COLUMN "version_change_source" varchar;`);
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "rentals" DROP COLUMN "change_source";
  ALTER TABLE "_rentals_v" DROP COLUMN "version_change_source";`);
}
