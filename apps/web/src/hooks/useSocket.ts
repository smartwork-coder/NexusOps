import { useEffect, useRef, useState } from 'react';
import { io, Socket } from 'socket.io-client';

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || 'ws://localhost:8080';

interface UseSocketOptions {
  autoConnect?: boolean;
  namespace?: string;
  rooms?: string[];
}

export function useSocket({ autoConnect = true, namespace = '/', rooms = [] }: UseSocketOptions = {}) {
  const [isConnected, setIsConnected] = useState(false);
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    if (!autoConnect) return;

    const token = localStorage.getItem('nexus_token');
    
    const socket = io(`${SOCKET_URL}${namespace}`, {
      auth: { token },
      autoConnect: true,
      transports: ['websocket'],
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      // Join requested rooms (e.g., org:123, project:456)
      rooms.forEach((room) => socket.emit('join:room', { room }));
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [autoConnect, namespace, JSON.stringify(rooms)]);

  return { socket: socketRef.current, isConnected };
}
