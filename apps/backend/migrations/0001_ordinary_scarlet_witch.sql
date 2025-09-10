PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_chats` (
	`id` text PRIMARY KEY DEFAULT (uuid7()) NOT NULL,
	`title` text NOT NULL,
	`ticket_id` text,
	`ticket_status` text,
	`ticket_url` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`updated_at` integer DEFAULT (strftime('%s', 'now'))
);
--> statement-breakpoint
INSERT INTO `__new_chats`("id", "title", "ticket_id", "ticket_status", "ticket_url", "created_at", "updated_at") SELECT "id", "title", "ticket_id", "ticket_status", "ticket_url", "created_at", "updated_at" FROM `chats`;--> statement-breakpoint
DROP TABLE `chats`;--> statement-breakpoint
ALTER TABLE `__new_chats` RENAME TO `chats`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
ALTER TABLE `messages` ADD `created_at` integer DEFAULT (strftime('%s', 'now'));--> statement-breakpoint
ALTER TABLE `messages` ADD `updated_at` integer DEFAULT (strftime('%s', 'now'));