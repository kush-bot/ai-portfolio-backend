CREATE TABLE "user" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "user_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"name" varchar(256) NOT NULL,
	"first_name" varchar(256) NOT NULL,
	"picture_url" varchar(600) NOT NULL,
	"email" varchar(256) NOT NULL UNIQUE,
	"google_access_token" varchar(256) NOT NULL UNIQUE
);
