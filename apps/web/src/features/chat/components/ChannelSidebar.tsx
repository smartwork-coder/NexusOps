"use client";

import { Hash, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Channel } from "../types";

interface ChannelSidebarProps {
  channels: Channel[];
  activeChannelId: string;
  onSelectChannel: (channelId: string) => void;
}

export function ChannelSidebar({ channels, activeChannelId, onSelectChannel }: ChannelSidebarProps) {
  const publicChannels = channels.filter(c => c.type === 'channel');
  const directMessages = channels.filter(c => c.type === 'dm');

  return (
    <div className="w-64 border-r border-border bg-card flex flex-col h-full hidden md:flex">
      <div className="p-4 border-b border-border">
        <h2 className="font-semibold text-sm mb-3">Chat</h2>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search channels..."
            className="w-full bg-secondary/50 rounded-md border-0 py-2 pl-9 pr-3 text-sm focus:ring-1 focus:ring-primary"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-6">
        <div>
          <div className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Channels
          </div>
          <div className="space-y-0.5">
            {publicChannels.map(channel => (
              <button
                key={channel.id}
                onClick={() => onSelectChannel(channel.id)}
                className={`w-full flex items-center justify-between px-2 py-1.5 rounded-md text-sm transition-colors ${
                  activeChannelId === channel.id 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <Hash className="h-4 w-4 opacity-70" />
                  <span className="truncate">{channel.name}</span>
                </div>
                {channel.unreadCount && channel.unreadCount > 0 && activeChannelId !== channel.id && (
                  <Badge variant="destructive" className="h-5 px-1.5 min-w-[20px] flex items-center justify-center text-[10px]">
                    {channel.unreadCount}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="px-2 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Direct Messages
          </div>
          <div className="space-y-0.5">
            {directMessages.map(channel => (
              <button
                key={channel.id}
                onClick={() => onSelectChannel(channel.id)}
                className={`w-full flex items-center justify-between px-2 py-1.5 rounded-md text-sm transition-colors ${
                  activeChannelId === channel.id 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-foreground/70 hover:bg-secondary hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-2 truncate relative">
                  <div className="relative">
                    <Avatar className="h-5 w-5">
                      <AvatarFallback className="text-[10px]">
                        {channel.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span 
                      className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full border border-background ${
                        channel.online ? 'bg-green-500' : 'bg-gray-400'
                      }`} 
                    />
                  </div>
                  <span className="truncate">{channel.name}</span>
                </div>
                {channel.unreadCount && channel.unreadCount > 0 && activeChannelId !== channel.id && (
                  <Badge variant="destructive" className="h-5 px-1.5 min-w-[20px] flex items-center justify-center text-[10px]">
                    {channel.unreadCount}
                  </Badge>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
