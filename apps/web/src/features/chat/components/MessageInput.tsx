"use client";

import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MessageInputProps {
  onSendMessage: (content: string) => void;
  isPending: boolean;
  onTyping?: () => void;
}

export function MessageInput({ onSendMessage, isPending, onTyping }: MessageInputProps) {
  const [content, setContent] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [content]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    onTyping?.();
  };

  const handleSend = () => {
    if (content.trim() && !isPending) {
      onSendMessage(content.trim());
      setContent("");
    }
  };

  return (
    <div className="p-4 border-t border-border bg-card">
      <div className="relative flex items-end gap-2 max-w-4xl mx-auto">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
          className="flex-1 max-h-[200px] min-h-[44px] w-full resize-none rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 overflow-y-auto"
          rows={1}
          disabled={isPending}
        />
        <Button
          size="icon"
          className="h-[44px] w-[44px] shrink-0"
          onClick={handleSend}
          disabled={!content.trim() || isPending}
        >
          <Send className="h-4 w-4" />
        </Button>
      </div>
      <div className="text-xs text-muted-foreground text-center mt-2">
        <span className="font-semibold">Enter</span> to send, <span className="font-semibold">Shift + Enter</span> for new line
      </div>
    </div>
  );
}
