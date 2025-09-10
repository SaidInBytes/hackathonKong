import { createContext, useContext, useState, useCallback, ReactNode } from "react";
import type { ChatDTO, MessagePayload, SendMessageDTO, NewChatRequestDTO, ExistingChatRequestDTO } from "@repo/types";

interface ChatContextType {
  chatId: string | undefined;
  activeChat: ChatDTO | undefined;
  messages: MessagePayload[];
  isLoading: boolean;
  sendMessage: (payload: SendMessageDTO) => Promise<void>;
  setChatId: (id: string | undefined) => void;
  setActiveChat: (chat: ChatDTO) => void;  // Method to set active chat
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

interface ChatProviderProps {
  initialChatId?: string;
  children: ReactNode;
}

export const ChatProvider = ({ children, initialChatId }: ChatProviderProps) => {
  const [chatId, setChatId] = useState<string | undefined>(initialChatId);
  const [activeChat, setActiveChat] = useState<ChatDTO | undefined>(undefined);  // State for active chat
  const [messages, setMessages] = useState<MessagePayload[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = useCallback(
    async (payload: SendMessageDTO) => {
      setIsLoading(true);

      try {
        if (payload.type === "new") {
          const requestPayload: NewChatRequestDTO = {
            messages: [payload.message],
            userId: payload.userId
          };

          const createChatResponse = await fetch("http://localhost:8000/api/chat/new", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(requestPayload),
          });

          if (!createChatResponse.ok) throw new Error("Failed to create chat");

          const newChat: ChatDTO = await createChatResponse.json();

          console.log(newChat);

          setChatId(newChat.id);
          setMessages(newChat.messages);
          setActiveChat(newChat);  // Set the active chat after creation
        }

        if (payload.type === "existing") {
          const requestPayload: ExistingChatRequestDTO = {
            chatId: payload.chatId,
            message: payload.message,
            userId: payload.userId
          };

          const response = await fetch(
            `http://localhost:8000/api/chats/${payload.chatId}/message`,
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(requestPayload),
            }
          );

          if (!response.ok) throw new Error("Failed to send message");

          const updatedChat: ChatDTO = await response.json();
          setMessages(updatedChat.messages);
          console.log(updatedChat.messages);
          setActiveChat(prev => prev ? { ...prev, messages: updatedChat.messages } : updatedChat);

        }
      } catch (err) {
        console.error("Failed to send message", err);
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  return (
    <ChatContext.Provider value={{ chatId, activeChat, messages, sendMessage, isLoading, setChatId, setActiveChat }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("useChat must be used inside a ChatProvider");
  return ctx;
};
