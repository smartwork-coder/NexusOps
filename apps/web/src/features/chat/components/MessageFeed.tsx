"use client";

import { useEffect, useRef } from "react";
import { Message } from "../types";
import { format } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface MessageFeedProps {
  messages: Message[];
  isTyping?: boolean;
}

export function MessageFeed({ messages, isTyping }: MessageFeedProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div ref={containerRef} className="flex-1 overflow-y-auto p-4 space-y-6">
      {messages.map((message, index) => {
        const showHeader =
          index === 0 ||
          messages[index - 1].userId !== message.userId ||
          new Date(message.timestamp).getTime() - new Date(messages[index - 1].timestamp).getTime() > 5 * 60 * 1000;

        return (
          <div key={message.id} className={`flex gap-4 max-w-4xl mx-auto ${!showHeader ? 'mt-1' : ''}`}>
            {showHeader ? (
              <Avatar className="h-10 w-10 shrink-0">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {message.userName.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
            ) : (
              <div className="w-10 shrink-0" />
            )}
            
            <div className="flex-1 min-w-0">
              {showHeader && (
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-semibold text-sm">{message.userName}</span>
                  <span className="text-xs text-muted-foreground">
                    {format(new Date(message.timestamp), "h:mm a")}
                  </span>
                </div>
              )}
              <div className="text-sm text-foreground/90 whitespace-pre-wrap break-words">
                {message.content}
              </div>
            </div>
          </div>
        );
      })}
      
      {isTyping && (
        <div className="flex gap-4 max-w-4xl mx-auto">
          <Avatar className="h-10 w-10 shrink-0">
            <AvatarFallback className="bg-primary/10 text-primary">?</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0 pt-3">
            <div className="flex gap-1">
              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
            <p className="text-xs text-muted-foreground mt-2">Someone is typing...</p>
          </div>
        </div>
      )}
      
      <div ref={bottomRef} className="h-4" />
    </div>
  );
}
