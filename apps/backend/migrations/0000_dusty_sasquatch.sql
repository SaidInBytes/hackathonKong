CREATE TABLE `chats` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`ticket_id` text,
	`ticket_status` text,
	`ticket_url` text,
	`created_at` text DEFAULT '2025-04-21T16:32:31.813Z'
);
--> statement-breakpoint
CREATE TABLE `messages` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`chat_id` text NOT NULL,
	`sender` text NOT NULL,
	`avatar` text,
	`content` text NOT NULL,
	`timestamp` text NOT NULL,
	`is_first_message` integer DEFAULT false
);
