"use client";

import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@repo/ui/components/popover";
import { Button } from "@repo/ui/components/button";
import { Card, CardContent } from "@repo/ui/components/card";
import { cn } from "@repo/ui/lib/utils";
import { ActiveChat } from "./active-chat";
import { User } from "@repo/types/user";
import { useChat } from "../chat-provider";
import { ChatList } from "./chat-list";
import { usePathname } from "next/navigation"; // Importera usePathname

type CornerPosition = "top-left" | "top-right" | "bottom-left" | "bottom-right";

interface PopoverChatProps {
  corner?: CornerPosition;
  user: User;
}

export const PopoverChat = ({ corner = "bottom-right", user }: PopoverChatProps) => {
  const [open, setOpen] = useState(false);
  const { chatId, setChatId } = useChat();
  const pathname = usePathname(); 

  const isIntranet = pathname?.startsWith("/intranat"); 

  if (!isIntranet) {
    return null; 
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          className={cn(
            "fixed z-50",
            corner === "top-left" && "top-4 left-4",
            corner === "top-right" && "top-4 right-4",
            corner === "bottom-left" && "bottom-4 left-4",
            corner === "bottom-right" && "bottom-4 right-4",
            "w-16 h-16 rounded-full"
          )}
          size="icon"
        >
          <img
            src="/aichat.png"
            alt="Bania Logo"
            width={64}
            height={64}
            className="rounded-full cursor-pointer"
          />
        </Button>
      </PopoverTrigger>

      <PopoverContent
        sideOffset={10}
        align="end"
        asChild
      >
        <Card className={cn("flex flex-col rounded-lg  min-h-[500px] min-w-[500px] px-1 relative")}>
          <CardContent className={cn("px-0 h-full")}>
            {!chatId ? (
              <ChatList onBack={() => setChatId(undefined)} user={user} />
            ) : (
              <ActiveChat chatId={chatId} onBack={() => setChatId(undefined)} user={user} />
            )}
          </CardContent>
        </Card>
      </PopoverContent>
    </Popover>
  );
};