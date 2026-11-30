CREATE TABLE "daily_visitor" (
	"id" serial PRIMARY KEY NOT NULL,
	"count" bigint DEFAULT 0,
	"day_start" timestamp NOT NULL,
	CONSTRAINT "daily_visitor_day_start_unique" UNIQUE("day_start")
);
--> statement-breakpoint
ALTER TABLE "survey" ALTER COLUMN "target_number" SET DATA TYPE integer;--> statement-breakpoint
ALTER TABLE "survey" ALTER COLUMN "reward_amount" SET DATA TYPE double precision;--> statement-breakpoint
ALTER TABLE "answer" ADD COLUMN "created_at" timestamp DEFAULT now();--> statement-breakpoint
ALTER TABLE "survey" ADD COLUMN "created_at" timestamp DEFAULT now();