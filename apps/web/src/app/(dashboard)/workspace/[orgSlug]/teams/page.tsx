"use client";

import { ChatInterface } from "@/features/chat/components/ChatInterface";

export default function TeamsPage() {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 min-h-0">
        <ChatInterface />
      </div>
    </div>
  );
}
