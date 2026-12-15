import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TYPE "public"."enum_rentals_category" AS ENUM('equipment', 'site', 'accessories');
  CREATE TYPE "public"."enum_rentals_price_mode" AS ENUM('on_request', 'fixed');
  CREATE TYPE "public"."enum_rentals_availability_mode" AS ENUM('on_request', 'stock');
  CREATE TYPE "public"."enum__rentals_v_version_category" AS ENUM('equipment', 'site', 'accessories');
  CREATE TYPE "public"."enum__rentals_v_version_price_mode" AS ENUM('on_request', 'fixed');
  CREATE TYPE "public"."enum__rentals_v_version_availability_mode" AS ENUM('on_request', 'stock');
  CREATE TABLE "users_sessions" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "created_at" timestamp(3) with time zone,
    "expires_at" timestamp(3) with time zone NOT NULL
  );

  CREATE TABLE "users" (
    "id" serial PRIMARY KEY NOT NULL,
    "role" "enum_users_role" DEFAULT 'editor' NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "email" varchar NOT NULL,
    "reset_password_token" varchar,
    "reset_password_expiration" timestamp(3) with time zone,
    "salt" varchar,
    "hash" varchar,
    "login_attempts" numeric DEFAULT 0,
    "lock_until" timestamp(3) with time zone
  );

  CREATE TABLE "media" (
    "id" serial PRIMARY KEY NOT NULL,
    "alt" varchar NOT NULL,
    "prefix" varchar DEFAULT '',
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "url" varchar,
    "thumbnail_u_r_l" varchar,
    "filename" varchar,
    "mime_type" varchar,
    "filesize" numeric,
    "width" numeric,
    "height" numeric,
    "focal_x" numeric,
    "focal_y" numeric,
    "sizes_card_url" varchar,
    "sizes_card_width" numeric,
    "sizes_card_height" numeric,
    "sizes_card_mime_type" varchar,
    "sizes_card_filesize" numeric,
    "sizes_card_filename" varchar
  );

  CREATE TABLE "rentals_specifications" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" varchar PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "value" varchar NOT NULL
  );

  CREATE TABLE "rentals" (
    "id" serial PRIMARY KEY NOT NULL,
    "title" varchar NOT NULL,
    "code" varchar NOT NULL,
    "category" "enum_rentals_category" DEFAULT 'equipment' NOT NULL,
    "description" varchar NOT NULL,
    "image_id" integer,
    "price_mode" "enum_rentals_price_mode" DEFAULT 'on_request' NOT NULL,
    "day_price" numeric,
    "week_price" numeric,
    "deposit" numeric,
    "rental_terms" varchar NOT NULL,
    "availability_mode" "enum_rentals_availability_mode" DEFAULT 'on_request' NOT NULL,
    "total_quantity" numeric DEFAULT 1 NOT NULL,
    "available_quantity" numeric DEFAULT 0 NOT NULL,
    "expected_available_date" timestamp(3) with time zone,
    "internal_note" varchar,
    "published" boolean DEFAULT false,
    "is_demo" boolean DEFAULT false,
    "sort_order" numeric DEFAULT 0,
    "updated_by_id" integer,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "_rentals_v_version_specifications" (
    "_order" integer NOT NULL,
    "_parent_id" integer NOT NULL,
    "id" serial PRIMARY KEY NOT NULL,
    "label" varchar NOT NULL,
    "value" varchar NOT NULL,
    "_uuid" varchar
  );

  CREATE TABLE "_rentals_v" (
    "id" serial PRIMARY KEY NOT NULL,
    "parent_id" integer,
    "version_title" varchar NOT NULL,
    "version_code" varchar NOT NULL,
    "version_category" "enum__rentals_v_version_category" DEFAULT 'equipment' NOT NULL,
    "version_description" varchar NOT NULL,
    "version_image_id" integer,
    "version_price_mode" "enum__rentals_v_version_price_mode" DEFAULT 'on_request' NOT NULL,
    "version_day_price" numeric,
    "version_week_price" numeric,
    "version_deposit" numeric,
    "version_rental_terms" varchar NOT NULL,
    "version_availability_mode" "enum__rentals_v_version_availability_mode" DEFAULT 'on_request' NOT NULL,
    "version_total_quantity" numeric DEFAULT 1 NOT NULL,
    "version_available_quantity" numeric DEFAULT 0 NOT NULL,
    "version_expected_available_date" timestamp(3) with time zone,
    "version_internal_note" varchar,
    "version_published" boolean DEFAULT false,
    "version_is_demo" boolean DEFAULT false,
    "version_sort_order" numeric DEFAULT 0,
    "version_updated_by_id" integer,
    "version_updated_at" timestamp(3) with time zone,
    "version_created_at" timestamp(3) with time zone,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_kv" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar NOT NULL,
    "data" jsonb NOT NULL
  );

  CREATE TABLE "payload_locked_documents" (
    "id" serial PRIMARY KEY NOT NULL,
    "global_slug" varchar,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_locked_documents_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "users_id" integer,
    "media_id" integer,
    "rentals_id" integer
  );

  CREATE TABLE "payload_preferences" (
    "id" serial PRIMARY KEY NOT NULL,
    "key" varchar,
    "value" jsonb,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  CREATE TABLE "payload_preferences_rels" (
    "id" serial PRIMARY KEY NOT NULL,
    "order" integer,
    "parent_id" integer NOT NULL,
    "path" varchar NOT NULL,
    "users_id" integer
  );

  CREATE TABLE "payload_migrations" (
    "id" serial PRIMARY KEY NOT NULL,
    "name" varchar,
    "batch" numeric,
    "updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
    "created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );

  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rentals_specifications" ADD CONSTRAINT "rentals_specifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."rentals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "rentals" ADD CONSTRAINT "rentals_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "rentals" ADD CONSTRAINT "rentals_updated_by_id_users_id_fk" FOREIGN KEY ("updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_rentals_v_version_specifications" ADD CONSTRAINT "_rentals_v_version_specifications_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_rentals_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_rentals_v" ADD CONSTRAINT "_rentals_v_parent_id_rentals_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."rentals"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_rentals_v" ADD CONSTRAINT "_rentals_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_rentals_v" ADD CONSTRAINT "_rentals_v_version_updated_by_id_users_id_fk" FOREIGN KEY ("version_updated_by_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_rentals_fk" FOREIGN KEY ("rentals_id") REFERENCES "public"."rentals"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "rentals_specifications_order_idx" ON "rentals_specifications" USING btree ("_order");
  CREATE INDEX "rentals_specifications_parent_id_idx" ON "rentals_specifications" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "rentals_code_idx" ON "rentals" USING btree ("code");
  CREATE INDEX "rentals_image_idx" ON "rentals" USING btree ("image_id");
  CREATE INDEX "rentals_published_idx" ON "rentals" USING btree ("published");
  CREATE INDEX "rentals_updated_by_idx" ON "rentals" USING btree ("updated_by_id");
  CREATE INDEX "rentals_updated_at_idx" ON "rentals" USING btree ("updated_at");
  CREATE INDEX "rentals_created_at_idx" ON "rentals" USING btree ("created_at");
  CREATE INDEX "_rentals_v_version_specifications_order_idx" ON "_rentals_v_version_specifications" USING btree ("_order");
  CREATE INDEX "_rentals_v_version_specifications_parent_id_idx" ON "_rentals_v_version_specifications" USING btree ("_parent_id");
  CREATE INDEX "_rentals_v_parent_idx" ON "_rentals_v" USING btree ("parent_id");
  CREATE INDEX "_rentals_v_version_version_code_idx" ON "_rentals_v" USING btree ("version_code");
  CREATE INDEX "_rentals_v_version_version_image_idx" ON "_rentals_v" USING btree ("version_image_id");
  CREATE INDEX "_rentals_v_version_version_published_idx" ON "_rentals_v" USING btree ("version_published");
  CREATE INDEX "_rentals_v_version_version_updated_by_idx" ON "_rentals_v" USING btree ("version_updated_by_id");
  CREATE INDEX "_rentals_v_version_version_updated_at_idx" ON "_rentals_v" USING btree ("version_updated_at");
  CREATE INDEX "_rentals_v_version_version_created_at_idx" ON "_rentals_v" USING btree ("version_created_at");
  CREATE INDEX "_rentals_v_created_at_idx" ON "_rentals_v" USING btree ("created_at");
  CREATE INDEX "_rentals_v_updated_at_idx" ON "_rentals_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_rentals_id_idx" ON "payload_locked_documents_rels" USING btree ("rentals_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "rentals_specifications" CASCADE;
  DROP TABLE "rentals" CASCADE;
  DROP TABLE "_rentals_v_version_specifications" CASCADE;
  DROP TABLE "_rentals_v" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_rentals_category";
  DROP TYPE "public"."enum_rentals_price_mode";
  DROP TYPE "public"."enum_rentals_availability_mode";
  DROP TYPE "public"."enum__rentals_v_version_category";
  DROP TYPE "public"."enum__rentals_v_version_price_mode";
  DROP TYPE "public"."enum__rentals_v_version_availability_mode";`)
}
