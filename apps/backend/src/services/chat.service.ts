// src/services/chat.service.ts

import { db } from "@db";
import { chats, messages } from "../db/schema";
import { logger } from '@utils';
import { ChatDTO, MessagePayload, NewMessagePayload } from '@repo/types';
import { eq } from "drizzle-orm";
import * as ChatRepo from '@repos/chat.repository';

export const createChatWithMessages = async (
  chatData: {
    title: string;
    ticketKey: string;
    ticketStatus: string;
    ticketUrl: string;
    userId: string;
  },
  messagesData: NewMessagePayload[]
): Promise<ChatDTO> => {
  const { title, ticketKey, ticketStatus, ticketUrl, userId } = chatData;

  logger.info("[createChatWithMessages] Starting chat creation with data:", { title, ticketKey, ticketStatus, ticketUrl, userId });

  try {
    // Step 1: Create the chat in the database
    logger.info("[createChatWithMessages] Inserting new chat into database...");
    const result = await db.insert(chats).values({
      title,
      type: "ticket",
      ticketKey,
      ticketStatus,
      ticketUrl,
      userId,
    }).returning({ insertedId: chats.id });

    const chatId = result[0]?.insertedId;

    // Check if chatId is undefined, and throw an error if it is
    if (!chatId) {
      logger.error("[createChatWithMessages] Failed to create chat. Missing chat ID.");
      throw new Error("Failed to create chat. Missing chat ID.");
    }

    logger.info("[createChatWithMessages] Chat created with ID:", chatId);

    // Step 2: Format and insert the messages
    logger.info("[createChatWithMessages] Formatting messages for insertion...");
    const formattedMessages = messagesData.map((message, index) => ({
      chatId,
      userId,
      sender: message.role, // "user", "assistant", or "agent"
      content: message.content,
      timestamp: new Date().toISOString(),
      isFirstMessage: index === 0,
    }));

    // Step 3: Insert the messages into the messages table
    logger.info("[createChatWithMessages] Inserting messages into the database...");
    await db.insert(messages).values(formattedMessages);
    logger.info("[createChatWithMessages] Messages inserted successfully.");

    // Step 4: Return the created chat along with the associated messages
    const createdMessages: MessagePayload[] = formattedMessages.map((msg) => ({
      id: `${msg.chatId}-${msg.timestamp}`,
      role: msg.sender,
      content: msg.content,
      createdAt: msg.timestamp,
    }));

    logger.info("[createChatWithMessages] Returning created chat with messages.");

    return {
      id: chatId,
      type: "ticket",
      title,
      ticketKey,
      ticketStatus,
      ticketUrl,
      userId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      messages: createdMessages,
    };
  } catch (err) {
    logger.error("[createChatWithMessages] Error occurred:", err);
    throw err;
  }
};

export const addMessageToChat = async (chatId: string, message: NewMessagePayload, userId: string) => {
  const [chat, existingMessages] = await Promise.all([
    ChatRepo.getChatById(chatId),
    ChatRepo.getMessagesForChat(chatId),
  ]);

  if (!chat) {
    throw new Error("Chat not found");
  }

  const newMessages = await ChatRepo.addMessagesToChat(chatId, userId, [message]);

  const updatedMessages = [...existingMessages, ...newMessages];
  logger.info(`[addMessageToChat] Updated messages: ${JSON.stringify(updatedMessages)}`);
  const updatedChat: ChatDTO = {
    id: chatId,
    type: chat.type as "ticket",
    title: chat.title,
    ticketKey: chat.ticketKey || "",
    ticketStatus: chat.ticketStatus || "",
    ticketUrl: chat.ticketUrl || "",
    userId: chat.userId,
    createdAt: chat.createdAt ? new Date(chat.createdAt).toISOString() : "",
    updatedAt: chat.updatedAt ? new Date(chat.updatedAt).toISOString() : "",
    messages: updatedMessages
  };

  logger.info(`[addMessageToChat] Updated chat: ${JSON.stringify(updatedChat)}`);

  return updatedChat;
};

// Fetch all chats for a specific user
export const getChatsForUser = async (userId: string): Promise<ChatDTO[]> => {
  try {
    logger.info(`[getChatsForUser] Fetching chats for user: ${userId}`);

    const result = await db.select().from(chats).where(eq(chats.userId, userId));

    if (!result.length) {
      return [];
    }

    const chatsWithMessages = await Promise.all(result.map(async (chat) => {
      const chatMessages = await db.select().from(messages).where(eq(messages.chatId, chat.id));

      const messagesPayload: MessagePayload[] = chatMessages.map(msg => ({
        id: `${msg.chatId}-${msg.timestamp}`,
        role: msg.sender as "user" | "assistant" | "agent",
        content: msg.content,
        createdAt: msg.timestamp,
      }));

      return {
        id: chat.id,
        title: chat.title,
        type: chat.type,
        ticketKey: chat.ticketKey || "",
        ticketStatus: chat.ticketStatus || "",
        ticketUrl: chat.ticketUrl || "",
        resolvedWithDocs: chat.resolvedWithDocs,
        answer: chat.answer,
        suggestedArticles: chat.answer,
        userId: chat.userId,
        createdAt: chat.createdAt ? new Date(chat.createdAt).toISOString() : "",
        updatedAt: chat.updatedAt ? new Date(chat.updatedAt).toISOString() : "",
        messages: messagesPayload,
      };
    }));

    return chatsWithMessages as ChatDTO[];
  } catch (error) {
    logger.error("[getChatsForUser] Error fetching chats:", error);
    throw new Error("Failed to fetch chats.");
  }
};
