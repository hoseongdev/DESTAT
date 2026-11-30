// Schemas for survey

// for static data
// - title
// - description
// - targetNumber
// - rewardAmount
// - question & option
// - owner
// - image
// - finish

// for dynamic data
// - answers
// - view

import {
  varchar,
  pgTable,
  text,
  bigint,
  jsonb,
  boolean,
  serial,
} from "drizzle-orm/pg-core";

export const survey = pgTable("survey", {
  id: varchar().notNull().primaryKey(),
  title: varchar().notNull(),
  description: text().notNull(),
  target_number: bigint({ mode: "bigint" }).notNull(),
  reward_amount: bigint({ mode: "bigint" }).notNull(),
  questions: jsonb().notNull(),
  owner: varchar().notNull(),
  image: text().notNull(),
  finish: boolean().default(false),
  view: bigint({ mode: "number" }).default(0),
});

export const answer = pgTable("answer", {
  id: serial().primaryKey(),
  answers: jsonb().default({}),
  survey_id: varchar().references(() => survey.id),
});
