import { db } from '@db';
import { chats, messages } from '@db/schema';
import { MessagePayload, NewMessagePayload } from '@repo/types';
import { logger } from '@utils';
import { eq, asc } from 'drizzle-orm';

export const createChat = async (data: Omit<typeof chats.$inferInsert, 'id' | 'createdAt' | 'updatedAt'>) => {
  const [chat] = await db
    .insert(chats)
    .values(data)
    .returning();
  return chat;
};

export const addMessagesToChat = async (
  chatId: string,
  userId: string,
  newMessages: NewMessagePayload[]
) => {
  const enriched = newMessages.map((msg) => ({
    chatId,
    userId,
    timestamp: new Date().toISOString(),
    sender: msg.role,
    content: msg.content,
  }));


  const savedMessages = await db.insert(messages).values(enriched).returning();
  logger.info(`[addMessagesToChat] Saved ${savedMessages.length} messages`);

  const parsedMessages: MessagePayload[] = savedMessages.map((message) => ({
    id: String(message.id),
    role: message.sender as "user" | "assistant" | "agent",
    content: message.content as string,
    createdAt: message.timestamp as string,
  }));

  logger.info(`[addMessagesToChat] Parsed messages: ${JSON.stringify(parsedMessages)}`);


  return parsedMessages;

};

export const getChatById = async (chatId: string) => {
  const [chat] = await db.select().from(chats).where(eq(chats.id, chatId));
  return chat;
};

export const getMessagesForChat = async (chatId: string): Promise<MessagePayload[]> => {
  const rows = await db
    .select()
    .from(messages)
    .where(eq(messages.chatId, chatId))
    .orderBy(asc(messages.timestamp));

  const parsedMessages: MessagePayload[] = rows.map((row) => ({
    id: String(row.id),
    role: row.sender as "user" | "assistant" | "agent",
    content: row.content as string,
    createdAt: row.timestamp as string,
  }));

  return parsedMessages;
};
