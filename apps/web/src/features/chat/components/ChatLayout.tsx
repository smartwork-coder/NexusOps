"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ChannelSidebar } from "./ChannelSidebar";
import { MessageFeed } from "./MessageFeed";
import { MessageInput } from "./MessageInput";
import { Channel, Message } from "../types";
import { Hash } from "lucide-react";
import { useAppSelector } from "@/store";

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api/v1';

export function ChatLayout() {
  const [activeChannelId, setActiveChannelId] = useState<string>("chan-1"); // Default to #general if available
  const [isTyping, setIsTyping] = useState(false);
  const queryClient = useQueryClient();
  const { user } = useAppSelector((state) => state.auth);

  // Fetch Channels
  const { data: channels = [], isLoading: channelsLoading } = useQuery<Channel[]>({
    queryKey: ["channels"],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/chat/channels`);
      if (!res.ok) throw new Error("Failed to fetch channels");
      return res.json();
    },
  });

  // Fetch Messages for active channel
  const { data: messages = [], isLoading: messagesLoading } = useQuery<Message[]>({
    queryKey: ["messages", activeChannelId],
    queryFn: async () => {
      const res = await fetch(`${API_URL}/chat/messages/${activeChannelId}`);
      if (!res.ok) throw new Error("Failed to fetch messages");
      return res.json();
    },
    enabled: !!activeChannelId,
  });

  // Send Message Mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (content: string) => {
      const res = await fetch(`${API_URL}/chat/messages/${activeChannelId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          content,
          userId: user?.id || "unknown",
          userName: user?.name || "Unknown User",
        }),
      });
      if (!res.ok) throw new Error("Failed to send message");
      return res.json();
    },
    onMutate: async (newContent) => {
      await queryClient.cancelQueries({ queryKey: ["messages", activeChannelId] });
      const previousMessages = queryClient.getQueryData<Message[]>(["messages", activeChannelId]);

      if (previousMessages) {
        queryClient.setQueryData<Message[]>(["messages", activeChannelId], [
          ...previousMessages,
          {
            id: `temp-${Date.now()}`,
            channelId: activeChannelId,
            content: newContent,
            userId: user?.id || "unknown",
            userName: user?.name || "Unknown User",
            timestamp: new Date().toISOString(),
          },
        ]);
      }
      return { previousMessages };
    },
    onError: (err, newContent, context) => {
      if (context?.previousMessages) {
        queryClient.setQueryData(["messages", activeChannelId], context.previousMessages);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["messages", activeChannelId] });
    },
  });

  const activeChannel = channels.find((c) => c.id === activeChannelId);

  const handleSendMessage = (content: string) => {
    sendMessageMutation.mutate(content);
    setIsTyping(false); // Reset typing indicator on send
  };

  const handleTyping = () => {
    // In a real app, emit a socket event here
    // For demo, we just simulate typing locally if needed, but usually we'd listen for OTHER users typing.
    // We'll leave it empty for local typing.
  };

  if (channelsLoading) {
    return <div className="flex-1 flex items-center justify-center">Loading chat...</div>;
  }

  return (
    <div className="flex flex-1 h-[calc(100vh-3.5rem-2rem)] border border-border rounded-lg overflow-hidden bg-background shadow-sm">
      <ChannelSidebar 
        channels={channels} 
        activeChannelId={activeChannelId} 
        onSelectChannel={setActiveChannelId} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <div className="h-14 border-b border-border flex items-center px-4 shrink-0 bg-card">
          <div className="flex items-center gap-2">
            {activeChannel?.type === 'channel' && <Hash className="h-5 w-5 opacity-70" />}
            <h2 className="font-semibold">{activeChannel?.name || "Select a channel"}</h2>
          </div>
        </div>
        
        <div className="flex-1 overflow-hidden flex flex-col relative">
          {messagesLoading ? (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              Loading messages...
            </div>
          ) : (
            <MessageFeed messages={messages} isTyping={isTyping} />
          )}
        </div>
        
        <MessageInput 
          onSendMessage={handleSendMessage} 
          isPending={sendMessageMutation.isPending}
          onTyping={handleTyping}
        />
      </div>
    </div>
  );
}
