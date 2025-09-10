import { useChat } from "../chat-provider";
import { useEffect, useState } from "react";
import { ChatDTO, User } from "@repo/types";
import { ScrollArea } from "@repo/ui/components/scroll-area";
import { ChatInput } from "./chat-input";
import { ChatCard } from "./chat-card";

interface ChatListProps {
  onBack: () => void;
  user: User;
}

export const ChatList = ({ onBack, user }: ChatListProps) => {
  const { sendMessage, isLoading } = useChat();
  const [chats, setChats] = useState<ChatDTO[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(true);

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const response = await fetch(`http://localhost:8000/api/chats/${user.id}`);
        if (!response.ok) throw new Error("Failed to fetch chats");
        const chatData: ChatDTO[] = await response.json();
        setChats(chatData);
      } catch (err) {
        console.error("Error fetching chats:", err);
      } finally {
        setIsChatLoading(false);
      }
    };

    fetchChats();
  }, [user.id]);

  const handleSendMessage = async (message: string) => {
    try {
      await sendMessage({
        type: "new",
        userId: user.id,
        message: {
          role: "user",
          content: message,
        },
      });
    } catch (err) {
      console.error("Error sending message:", err);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="p-4 space-y-4 h-[850px]">
        {isChatLoading ? (
          <p className="text-center text-gray-500">Loading chats...</p>
        ) : chats.length === 0 ? (
          <p className="text-center text-gray-500">No chats yet. Send a message to start a chat.</p>
        ) : (
          chats.map((chat) => (
            <ChatCard key={chat.id} chat={chat} />
          ))
        )}
      </ScrollArea>

      {chats.length > 0 && !isChatLoading && (
        <ChatInput
          onSend={handleSendMessage}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};
