"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { apiClient } from "@/lib/api";
import { useState, useRef, useEffect } from "react";
import { Hash, MessageSquare, Send, MoreVertical, Search, Bell } from "lucide-react";
import { useAppSelector } from "@/store";
import { useSocket } from "../hooks/useSocket";

interface Channel {
  id: string;
  name: string;
  type: "channel" | "dm";
  online?: boolean;
}

interface Message {
  id: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
}

export function ChatInterface() {
  const { user } = useAppSelector((state) => state.auth);
  const [activeChannelId, setActiveChannelId] = useState<string>("chan-1");
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const queryClient = useQueryClient();
  const { isConnected, onlineUsers, sendMessage: sendSocketMessage } = useSocket(activeChannelId);

  const { data: channels } = useQuery({
    queryKey: ["chat-channels"],
    queryFn: async () => {
      const res = await apiClient.get<Channel[]>("/chat/channels");
      return res.data;
    },
  });

  const { data: messages, isLoading: isLoadingMessages } = useQuery({
    queryKey: ["chat-messages", activeChannelId],
    queryFn: async () => {
      const res = await apiClient.get<Message[]>(`/chat/messages/${activeChannelId}`);
      return res.data;
    },
    enabled: !!activeChannelId,
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const activeChannel = channels?.find((c) => c.id === activeChannelId);

  return (
    <div className="flex h-full border border-border rounded-xl bg-card overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 border-r border-border bg-secondary/30 flex flex-col hidden md:flex">
        <div className="p-4 border-b border-border flex items-center justify-between">
          <h3 className="font-semibold text-foreground">Nexus Team</h3>
          <button className="text-muted-foreground hover:text-foreground">
            <Bell size={16} />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-3 space-y-6">
          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">Channels</h4>
            <div className="space-y-1">
              {channels?.filter((c) => c.type === "channel").map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => setActiveChannelId(channel.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors ${
                    activeChannelId === channel.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                  }`}
                >
                  <Hash size={16} className="opacity-70" />
                  {channel.name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-2">Direct Messages</h4>
            <div className="space-y-1">
              {channels?.filter((c) => c.type === "dm").map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => setActiveChannelId(channel.id)}
                  className={`w-full flex items-center gap-2 px-2 py-1.5 rounded-md text-sm transition-colors ${
                    activeChannelId === channel.id
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-foreground/70 hover:bg-foreground/5 hover:text-foreground"
                  }`}
                >
                  <div className="relative">
                    <div className="h-4 w-4 rounded bg-primary/20 flex items-center justify-center text-[8px] font-bold">
                      {channel.name.charAt(0)}
                    </div>
                    {(channel.online || onlineUsers.includes(channel.id)) && (
                      <div className="absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full bg-green-500 border border-card" />
                    )}
                  </div>
                  {channel.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-background relative">
        {/* Header */}
        <div className="h-14 border-b border-border flex items-center justify-between px-4 lg:px-6 bg-card/50 backdrop-blur-sm">
          <div className="flex items-center gap-2 font-semibold">
            {activeChannel?.type === "channel" ? <Hash size={18} className="text-muted-foreground" /> : <MessageSquare size={18} className="text-muted-foreground" />}
            {activeChannel?.name || "Loading..."}
          </div>
          <div className="flex items-center gap-3 text-muted-foreground">
            <Search size={18} className="cursor-pointer hover:text-foreground transition-colors" />
            <MoreVertical size={18} className="cursor-pointer hover:text-foreground transition-colors" />
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {isLoadingMessages ? (
            <div className="h-full flex items-center justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : messages?.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
              <MessageSquare size={48} className="mb-4 opacity-20" />
              <p>No messages yet. Start the conversation!</p>
            </div>
          ) : (
            messages?.map((msg) => {
              const isMe = msg.userId === user?.id;
              return (
                <div key={msg.id} className={`flex gap-3 max-w-[80%] ${isMe ? "ml-auto flex-row-reverse" : ""}`}>
                  <div className="h-8 w-8 rounded-full bg-secondary flex-shrink-0 flex items-center justify-center text-xs font-medium">
                    {msg.userName.charAt(0)}
                  </div>
                  <div className={`flex flex-col gap-1 ${isMe ? "items-end" : ""}`}>
                    <div className="flex items-baseline gap-2">
                      <span className="font-medium text-sm">{isMe ? "You" : msg.userName}</span>
                      <span className="text-[10px] text-muted-foreground">
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <div className={`p-3 rounded-lg text-sm ${isMe ? "bg-primary text-primary-foreground rounded-tr-none" : "bg-secondary text-secondary-foreground rounded-tl-none"}`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 bg-card/50 border-t border-border">
          <form 
            onSubmit={(e) => { 
              e.preventDefault(); 
              if (inputText.trim()) {
                sendSocketMessage(inputText.trim());
                // Optimistically update query cache
                const newMsg = {
                  id: Date.now().toString(),
                  userId: user?.id || 'me',
                  userName: user?.name || 'Me',
                  content: inputText.trim(),
                  timestamp: new Date().toISOString(),
                };
                queryClient.setQueryData(["chat-messages", activeChannelId], (old: Message[] | undefined) => {
                  return old ? [...old, newMsg] : [newMsg];
                });
                setInputText(""); 
              }
            }}
            className="flex items-end gap-2 bg-background border border-border rounded-lg p-1 focus-within:ring-1 focus-within:ring-primary/50 transition-shadow"
          >
            <textarea
              className="flex-1 bg-transparent border-0 resize-none p-2 focus:ring-0 text-sm max-h-32 min-h-[40px]"
              placeholder={`Message ${activeChannel?.type === "channel" ? "#" : ""}${activeChannel?.name || "..."}`}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              rows={1}
            />
            <button 
              type="submit" 
              disabled={!inputText.trim() || !isConnected}
              className="h-9 w-9 bg-primary text-primary-foreground rounded-md flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed m-1 flex-shrink-0 transition-colors"
            >
              <Send size={16} className={inputText.trim() ? "translate-x-[-1px] translate-y-[1px]" : ""} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
