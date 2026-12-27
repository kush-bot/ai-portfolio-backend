CREATE TYPE "exchange" AS ENUM('nse', 'bse');--> statement-breakpoint
CREATE TABLE "user" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "user_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(256) NOT NULL,
	"first_name" varchar(256) NOT NULL,
	"picture_url" varchar(600) NOT NULL,
	"email" varchar(256) NOT NULL UNIQUE,
	"google_access_token" varchar(256) NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "user_refernces" (
	"user_id" integer PRIMARY KEY,
	"exchange" "exchange" DEFAULT 'nse'::"exchange" NOT NULL,
	"quick_look_stocks" text[] DEFAULT '{}'::text[] NOT NULL
);
--> statement-breakpoint
ALTER TABLE "user_refernces" ADD CONSTRAINT "user_refernces_user_id_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "user"("id");