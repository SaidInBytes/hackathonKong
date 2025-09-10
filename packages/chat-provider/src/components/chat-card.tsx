import { ChatDTO } from "@repo/types";
import { useChat } from "../chat-provider";
import { Card, CardContent, CardHeader } from "@repo/ui/components/card";

interface ChatCardProps {
  chat: ChatDTO;
}

export const ChatCard = ({ chat }: ChatCardProps) => {
  const { setChatId, setActiveChat } = useChat();

  const handleSelectChat = () => {
    setChatId(chat.id);
    setActiveChat(chat);
  };

  return (
    <Card
      className="cursor-pointer hover:bg-gray-100 transition-all"
      onClick={handleSelectChat}
    >
      <CardHeader className="flex justify-between items-center">
        <p className="font-semibold text-lg">{chat.title}</p>
        <p className="text-sm text-gray-500">{new Date(chat.createdAt).toLocaleDateString()}</p>
      </CardHeader>
      <CardContent>
        <p className="text-gray-700">
          {chat.messages[0]?.content || "No messages yet."}
        </p>
      </CardContent>
    </Card>
  );
};
