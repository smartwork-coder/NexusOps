export interface ChatUser {
  id: string;
  name: string;
  avatar?: string;
  online: boolean;
}

export interface Channel {
  id: string;
  name: string;
  type: "channel" | "dm";
  online?: boolean; // For DM presence
  unreadCount?: number;
}

export interface Message {
  id: string;
  channelId: string;
  userId: string;
  userName: string;
  content: string;
  timestamp: string;
}
