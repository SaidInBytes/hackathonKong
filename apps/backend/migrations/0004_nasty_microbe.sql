ALTER TABLE `chats` ALTER COLUMN "ticket_key" TO "ticket_key" text DEFAULT '';--> statement-breakpoint
ALTER TABLE `chats` ALTER COLUMN "ticket_status" TO "ticket_status" text DEFAULT '';--> statement-breakpoint
ALTER TABLE `chats` ALTER COLUMN "ticket_url" TO "ticket_url" text DEFAULT '';--> statement-breakpoint
ALTER TABLE `chats` ALTER COLUMN "user_id" TO "user_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE `chats` ADD `type` text DEFAULT 'ticket';--> statement-breakpoint
ALTER TABLE `chats` ADD `resolved_with_docs` integer DEFAULT false;--> statement-breakpoint
ALTER TABLE `chats` ADD `answer` text DEFAULT '';--> statement-breakpoint
ALTER TABLE `chats` ADD `suggested_articles` blob DEFAULT 'null';