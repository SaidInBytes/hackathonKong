"use client";

import { useState } from "react";
import { Button } from "@repo/ui/components/button";
import { Input } from "@repo/ui/components/input";
import { Paperclip, Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  isLoading?: boolean;
}

export const ChatInput = ({ onSend, isLoading = false }: ChatInputProps) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSend(input.trim());
    setInput("");
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 w-full border-t p-3 bg-white shadow-lg rounded-b-lg z-20">
      <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full">
        <Button type="button" variant="ghost" size="icon" className="h-9 w-9">
          <Paperclip className="h-5 w-5 text-gray-500" />
        </Button>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Write a message..."
          className="flex-1 border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <Button
          disabled={isLoading}
          type="submit"
          variant="ghost"
          size="icon"
          className="h-9 w-9"
        >
          <Send className="h-5 w-5 text-gray-500" />
        </Button>
      </form>
    </div>
  );
};
