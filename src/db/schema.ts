import { pgTable, uuid, text, jsonb, integer, timestamp } from 'drizzle-orm/pg-core';

export const tasks = pgTable('tasks', {
  id: uuid('id').defaultRandom().primaryKey(),

  type: text('type').notNull(),

  inputPayload: jsonb('input_payload').notNull(),

  expectedOutputSchema: jsonb('expected_output_schema').notNull(),

  state: text('state').notNull().default('CREATED'),

  attempts: integer('attempts').notNull().default(0),
  maxAttempts: integer('max_attempts').notNull().default(3),

  createdAt: timestamp('created_at').defaultNow()
});
