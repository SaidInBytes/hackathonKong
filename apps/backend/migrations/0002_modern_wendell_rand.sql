CREATE TABLE `users` (
	`id` text PRIMARY KEY DEFAULT (uuid7()) NOT NULL,
	`username` text NOT NULL,
	`email` text NOT NULL,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`updated_at` integer DEFAULT (strftime('%s', 'now'))
);
--> statement-breakpoint
ALTER TABLE `chats` ADD `user_id` text DEFAULT 'defaultUserId' NOT NULL;--> statement-breakpoint
ALTER TABLE `messages` ADD `user_id` text DEFAULT 'defaultUserId' NOT NULL;--> statement-breakpoint
ALTER TABLE `messages` DROP COLUMN `avatar`;
