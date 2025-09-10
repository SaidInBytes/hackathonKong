import { useChat } from "@repo/chat-provider";
import { Bookmark, Star, UserIcon, MoreVertical, ArrowLeft, ExternalLink, BotIcon } from "lucide-react";
import { Button } from "@repo/ui/components/button";
import { Badge } from "@repo/ui/components/badge";
import { Avatar, AvatarFallback } from "@repo/ui/components/avatar";
import { User } from "@repo/types/user";
import { MessagePayload } from "@repo/types";
import { ChatInput } from "./chat-input";
import { ScrollArea } from "@repo/ui/components/scroll-area";
import { useEffect, useRef } from "react";

interface ActiveChatProps {
  onBack: () => void;
  user: User;
  chatId: string;
}

export const ActiveChat = ({ onBack, user, chatId }: ActiveChatProps) => {
  const { sendMessage, isLoading, activeChat } = useChat();

  if (!activeChat) return <div>Loading...</div>;  // Handle loading state for active chat

  if (activeChat.type === "search") return <div>Search chat not implemented yet</div>;


  const lastMessageRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeChat?.messages?.length]);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "in progress":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "waiting on customer":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "complete":
        return "bg-green-100 text-green-700 border-green-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between p-3 border-b">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <Avatar className="h-8 w-8 bg-gray-200 text-black">
            {user?.avatar && (
              <img
                src={user.avatar}
                alt={user.name}
                className="h-full w-full rounded-full object-cover"
              />
            )}
            <AvatarFallback>
              {user?.name?.[0]}
            </AvatarFallback>
          </Avatar>
          <span className="font-medium">{user.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bookmark className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <Star className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <UserIcon className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon">
            <MoreVertical className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Ticket Info */}
      <div className="px-4 py-3 border-b">
        <div className="flex flex-col">
          <h3 className="text-lg font-medium">{activeChat.title}</h3>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="flex items-center gap-1">
                <span>{activeChat.ticketKey}</span>
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 px-2 text-blue-600 flex items-center gap-1"
                onClick={() => window.open(activeChat.ticketUrl, "_blank")}
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span className="text-xs">View in JSM</span>
              </Button>
            </div>
            <Badge className={getStatusColor(activeChat.ticketStatus)}>
              {activeChat.ticketStatus}
            </Badge>
          </div>
        </div>
      </div>

      {/* Chat Body */}
      <div className="flex-1">
        <ScrollArea className=" h-[300px] overflow-y-hidden  px-4 pt-1 pb-14 ">
          <div className="flex flex-col gap-3">
            {activeChat.messages.map((msg: MessagePayload, index) => {
              const isLast = index === activeChat.messages.length - 1;
              return (
                <div
                  key={msg.id ?? `${msg.createdAt}-${msg.content}`}
                  ref={isLast ? lastMessageRef : null}
                  className={`flex ${msg.role === "agent" ? "justify-end" : "gap-3"}`}>
                  <div className={` max-w-[85%] min-w-[55%]`}>

                    <div className={`${msg.role === "agent"
                      ? "bg-blue-50 rounded-lg p-3"
                      : "bg-gray-100 rounded-lg p-3"}`}>
                      <p className="text-sm">{msg.content}</p>
                    </div>
                    <div className={`flex items-center  justify-between mt-1`}>
                      {msg.role === "agent" && (
                        <div className="flex items-center justify-between mt-1 w-full">
                          <p className="text-xs text-gray-500">{msg.createdAt}</p>
                          <div className="h-6 w-6 bg-blue-600 rounded-md flex items-center justify-center text-white text-xs">
                            <BotIcon className="h-4 w-4" />
                          </div>
                        </div>
                      )}
                      {msg.role === "user" && (
                        <div className="flex items-center justify-between mt-1 w-full">
                          <div className="h-6 w-6 bg-gray-600 rounded-md flex items-center justify-center text-white text-xs">
                            {user?.name?.[0] ?? "?"}
                          </div>
                          <p className="text-xs text-gray-500">{msg.createdAt}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>)
            }
            )}
          </div>
        </ScrollArea>
      </div>

      <ChatInput
        onSend={(message) => {
          sendMessage({
            type: "existing",
            userId: user.id,
            chatId,
            message: {
              role: "user",
              content: message,
            },
          });
        }}
        isLoading={isLoading}
      />
    </div>
  );
};
