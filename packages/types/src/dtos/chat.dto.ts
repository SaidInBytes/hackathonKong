// Shared base interface
interface BaseChatDTO {
  id: string;
  userId: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  messages: MessagePayload[];
}

// Ticket-based support chat
export interface TicketChatDTO extends BaseChatDTO {
  type: "ticket";
  ticketKey: string;
  ticketStatus: string;
  ticketUrl: string;
}

// RAG-based support chat (search-based)
export interface SearchChatDTO extends BaseChatDTO {
  type: "search";
  resolvedWithDocs: boolean;
  answer: string;
  url: string;
}

export type ChatDTO = TicketChatDTO | SearchChatDTO;


export interface ExistingChatRequestDTO {
  chatId: string;
  message: NewMessagePayload;
  userId: string;
}

export interface NewChatRequestDTO {
  messages: NewMessagePayload[];
  userId: string;
}

export interface NewMessagePayload {
  role: "user" | "assistant" | "agent";
  content: string;
}

export interface MessagePayload extends NewMessagePayload {
  id: string;
  createdAt: string;
}

export type SendMessageDTO =
  | {
    type: "new";
    userId: string;
    message: NewMessagePayload;
  }
  | {
    type: "existing";
    userId: string;
    chatId: string;
    message: NewMessagePayload;
  };
