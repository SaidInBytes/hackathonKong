import * as AIService from '@services/ai.service';
import { logger } from '@utils';
import { Request, Response } from 'express';
import * as ChatService from '@services/chat.service';
import { ChatDTO, ExistingChatRequestDTO, NewChatRequestDTO, SearchChatDTO } from '@repo/types';

export const determineRoute = async (req: Request<{}, {}, NewChatRequestDTO>, res: Response) => {
  try {
    const { messages } = req.body;
    logger.info(`[DetermineRoute] Messages: ${JSON.stringify(messages)}`);

    const determineIntentResponse = await fetch("http://host.docker.internal:8000/determine-intent", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        "messages": "{template://determine-intent}",
        "properties": {
          "customer_message": messages.map((m) => m.content).join("\n")
        }
      }),
    });

    if (!determineIntentResponse.ok) throw new Error("Failed to determine intent");

    const intent = await determineIntentResponse.json();
    const extractedContent = intent?.choices?.[0]?.message?.content;
    logger.info(`[DetermineRoute] Extracted Content: ${extractedContent}`);

    switch (extractedContent) {
      case "search_information":
        logger.info("[DetermineRoute] Handling search_information intent");
        return await searchInformationChat(req, res);

      case "create_ticket":
        logger.info("[DetermineRoute] Handling create_ticket intent");

        return await createTicketChat(req, res);

      default:
        logger.warn(`[DetermineRoute] Unknown intent received: ${extractedContent}`);
        return res.status(400).json({ error: "Unknown intent" });
    }
  } catch (err) {
    logger.error("[DetermineRoute] Error determining route:", err);
    res.status(500).json({ error: "Failed to determine route" });
  }
};


export const createTicketChat = async (req: Request<{}, {}, NewChatRequestDTO>, res: Response) => {
  try {
    const { messages, userId } = req.body;

    if (!messages || messages.length === 0) {
      logger.error("[CreateChat] No messages provided in request");
      return res.status(400).json({ error: "At least one message is required." });
    }

    logger.info("[CreateChat] Running AI + JSM processing...");
    const aiOutput = await AIService.processSupportTicketChat(messages);
    logger.info(`[CreateChat] AI output: ${JSON.stringify(aiOutput)}`);

    logger.info("[CreateChat] Creating chat...");
    const chat: ChatDTO = await ChatService.createChatWithMessages(
      {
        title: aiOutput.title,
        ticketKey: aiOutput.ticketKey,
        ticketStatus: aiOutput.ticketStatus,
        ticketUrl: aiOutput.ticketUrl,
        userId,
      },
      messages
    );


    logger.info(`[CreateChat] Running AI agent to determine response...`);
    const agentResponse = await AIService.processAgentResponse(chat.id, messages);

    if (agentResponse.role === 'agent') {
      logger.info(`[CreateChat] AI assistant responding to chat ${chat.id}`);

      const assistantMessage = agentResponse;
      const newChat = await ChatService.addMessageToChat(chat.id, assistantMessage, "agent");

      return res.status(201).json(newChat);
    }


    logger.info(`[CreateChat] Chat created successfully with ID: ${chat.id}`);
    res.status(201).json(chat);
  } catch (err) {
    logger.error("[CreateChat] Error during chat creation:", err);
    res.status(500).json({ error: "Failed to create chat" });
  }
};

export const searchInformationChat = async (req: Request<{}, {}, NewChatRequestDTO>, res: Response) => {
  try {
    const { messages, userId } = req.body;

    const aiOutput = await AIService.processSupportSearchChat(messages, userId);



    return res.status(200).json(aiOutput);
  } catch (err) {
    logger.error("[CreateChat] Error during chat creation:", err);
    res.status(500).json({ error: "Failed to create chat" });
  }

};

export const postMessage = async (
  req: Request<{ chatId: string }, {}, ExistingChatRequestDTO>,
  res: Response
) => {
  const { chatId } = req.params;
  const { message, userId } = req.body;

  if (!chatId) {
    return res.status(400).json({ error: 'Chat ID is required.' });
  }

  if (!message || !message.content || !message.role) {
    return res.status(400).json({ error: 'Message content and role are required.' });
  }

  try {
    logger.info(`[PostMessage] Adding message to chat ${chatId}`);
    const updatedChat = await ChatService.addMessageToChat(chatId, message, userId);

    // Fetch updated messages or use existing + new message
    const messages = [...updatedChat.messages, message];

    logger.info(`[PostMessage] Running AI agent to determine response...`);
    const agentResponse = await AIService.processAgentResponse(chatId, messages);

    if (agentResponse.role === 'agent') {
      logger.info(`[PostMessage] AI assistant responding to chat ${chatId}`);

      const assistantMessage = agentResponse;
      const newChat = await ChatService.addMessageToChat(chatId, assistantMessage, "agent");

      return res.status(201).json(newChat);
    }

    // if (agentResponse.type === 'escalate') {
    //   logger.info(`[PostMessage] Escalating chat ${chatId} to a human agent. Reason: ${agentResponse.reason}`);
    //
    //   // Optionally notify support team or trigger escalation event
    //   return res.status(202).json({ message: 'Escalating to live agent', chat: updatedChat });
    // }

    return res.status(201).json(updatedChat);
  } catch (err) {
    logger.error('[PostMessage] Error posting message:', err);
    return res.status(500).json({ error: 'Failed to post message' });
  }
};

export const getChats = async (req: Request, res: Response) => {
  const userId = req.params.userId;

  if (!userId) {
    return res.status(400).json({ error: "User ID is required." });
  }

  try {
    const chats = await ChatService.getChatsForUser(userId);

    if (!chats || chats.length === 0) {
      return res.status(404).json({ message: "No chats found for the user." });
    }

    res.status(200).json(chats);
  } catch (err) {
    logger.error("[getChats] Error fetching chats:", err);
    res.status(500).json({ error: "Failed to fetch chats." });
  }
};
