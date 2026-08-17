import { useEffect, useState } from 'react';
import { useSocket } from './useSocket';

type PresenceState = 'online' | 'offline' | 'away';

export function usePresence(tenantId: string | null) {
  const { socket, isConnected } = useSocket({
    autoConnect: !!tenantId,
    rooms: tenantId ? [`org:${tenantId}`] : [],
  });

  const [activeUsers, setActiveUsers] = useState<Record<string, PresenceState>>({});

  useEffect(() => {
    if (!socket || !isConnected) return;

    // Heartbeat mechanism to declare presence
    const heartbeatInterval = setInterval(() => {
      socket.emit('presence:heartbeat', { tenantId });
    }, 30000);

    // Listen for presence updates from other users in the org
    socket.on('presence:state', ({ userId, status }: { userId: string; status: PresenceState }) => {
      setActiveUsers((prev) => ({
        ...prev,
        [userId]: status,
      }));
    });

    return () => {
      clearInterval(heartbeatInterval);
      socket.off('presence:state');
    };
  }, [socket, isConnected, tenantId]);

  return { activeUsers, isConnected };
}
