import { useEffect, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { toast } from 'sonner';

let socket: Socket | null = null;

export const useSocket = (channelId?: string) => {
  const [isConnected, setIsConnected] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [typingUsers, setTypingUsers] = useState<Record<string, string[]>>({}); // channelId -> userIds

  useEffect(() => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('nexus_token') : null;
    const activeOrgId = typeof window !== 'undefined' ? localStorage.getItem('nexus_active_tenant_id') : null;

    if (!token || !activeOrgId) return;

    if (!socket) {
      socket = io(process.env.NEXT_PUBLIC_WS_URL || 'http://localhost:3001', {
        auth: { token },
        extraHeaders: { 'x-tenant-id': activeOrgId },
      });

      socket.on('connect', () => setIsConnected(true));
      socket.on('disconnect', () => setIsConnected(false));

      socket.on('presence:online_users', (users: string[]) => {
        setOnlineUsers(users);
      });

      socket.on('notification:new', (notification: any) => {
        toast(notification.title, {
          description: notification.message,
        });
        // You would typically increment a global bell counter here
      });

      socket.emit('presence:get_online_users');
    }

    return () => {
      // Don't completely destroy socket on unmount, just cleanup specific listeners if needed
      // If we want to completely destroy:
      // socket?.disconnect();
      // socket = null;
    };
  }, []);

  useEffect(() => {
    if (socket && channelId) {
      socket.emit('chat:join_channel', { channelId });

      const handleNewMessage = (msg: any) => {
        if (msg.channelId === channelId) {
          setMessages((prev) => [...prev, msg]);
        }
      };

      const handleTyping = (data: { userId: string, channelId: string, isTyping: boolean }) => {
        if (data.channelId === channelId) {
          setTypingUsers((prev) => {
            const current = prev[channelId] || [];
            if (data.isTyping && !current.includes(data.userId)) {
              return { ...prev, [channelId]: [...current, data.userId] };
            } else if (!data.isTyping) {
              return { ...prev, [channelId]: current.filter((id) => id !== data.userId) };
            }
            return prev;
          });
        }
      };

      socket.on('chat:new_message', handleNewMessage);
      socket.on('chat:user_typing', handleTyping);

      return () => {
        socket?.off('chat:new_message', handleNewMessage);
        socket?.off('chat:user_typing', handleTyping);
      };
    }
  }, [channelId]);

  const sendMessage = (content: string) => {
    if (socket && channelId) {
      socket.emit('chat:send_message', { channelId, content });
    }
  };

  const emitTyping = (isTyping: boolean) => {
    if (socket && channelId) {
      socket.emit('chat:typing', { channelId, isTyping });
    }
  };

  return { isConnected, onlineUsers, messages, sendMessage, emitTyping, typingUsers };
};
