import { sqliteTable, text, integer, blob } from 'drizzle-orm/sqlite-core';
import { relations, sql } from 'drizzle-orm';

// User Table
export const users = sqliteTable('users', {
  id: text('id')
    .primaryKey()
    .default(sql`(uuid7())`),
  username: text('username').notNull(),
  email: text('email').notNull(),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
});

// Chat Table
export const chats = sqliteTable('chats', {
  id: text('id').primaryKey().default(sql`(uuid7())`),
  title: text('title').notNull(),
  userId: text('user_id').notNull(),

  // Shared timestamp fields
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),

  type: text('type').default('ticket'),


  // Optional fields for TicketChatDTO
  ticketKey: text('ticket_key').default(""),
  ticketStatus: text('ticket_status').default(""),
  ticketUrl: text('ticket_url').default(""),

  // Optional fields for SearchChatDTO
  resolvedWithDocs: integer('resolved_with_docs', { mode: 'boolean' }).default(false),
  answer: text('answer').default(""),
  suggestedArticles: text('suggested_articles').default(""),
});

// Messages Table
export const messages = sqliteTable('messages', {
  id: integer('id').primaryKey({ autoIncrement: true }),
  chatId: text('chat_id').notNull(),
  sender: text('sender').notNull(),
  userId: text('user_id').notNull(),
  content: text('content').notNull(),
  timestamp: text('timestamp').notNull(),
  isFirstMessage: integer('is_first_message', { mode: 'boolean' }).default(false),
  createdAt: integer('created_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
  updatedAt: integer('updated_at', { mode: 'timestamp' }).default(sql`(strftime('%s', 'now'))`),
});

// Relationships
export const chatRelations = relations(chats, ({ many, one }) => ({
  messages: many(messages),
  user: one(users, {
    fields: [chats.userId],
    references: [users.id],
  }),
}));

export const messageRelations = relations(messages, ({ one }) => ({
  chat: one(chats, {
    fields: [messages.chatId],
    references: [chats.id],
  }),
  user: one(users, {
    fields: [messages.userId],
    references: [users.id],
  }),
}));
