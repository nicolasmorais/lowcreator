
import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const tools = pgTable('tools', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: text('name').notNull(),
  description: text('description').notNull(),
  href: text('href').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const prompts = pgTable('prompts', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    prompt: text('prompt').notNull(),
    toolId: uuid('tool_id').references(() => tools.id, { onDelete: 'cascade' }).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const videos = pgTable('videos', {
    id: uuid('id').defaultRandom().primaryKey(),
    title: text('title').notNull(),
    url: text('url').notNull(),
    comments: text('comments'),
    subtitles: text('subtitles'),
    thumbnail: text('thumbnail'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const products = pgTable('products', {
    id: uuid('id').defaultRandom().primaryKey(),
    title: text('title').notNull(),
    salesCopy: text('sales_copy'),
    ebookText: text('ebook_text'),
    adHeadlines: text('ad_headlines'),
    adCopy: text('ad_copy'),
    driveLinks: text('drive_links'),
    websiteUrl: text('website_url'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});
