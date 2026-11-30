'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useAuthContext } from './auth-provider';
import { createClient, getPublicUsersTopic, publishUser } from '@/lib/mqtt';

type MqttContextType = {
  loading: boolean;
  users: Set<number>;
};

const MqttContext = createContext<MqttContextType | null>(null);

type Props = {
  children: React.ReactNode;
};

export function MqttProvider(props: Props) {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<Set<number>>(new Set());

  const { user } = useAuthContext();

  useEffect(() => {
    setLoading(true);
    setUsers(new Set());
    const client = createClient(user?.id);
    client.on('connect', () => {
      client.subscribe(getPublicUsersTopic());
      if (user) {
        publishUser(client, user.id, true);
      }
      setLoading(false);
    });
    client.on('offline', () => {
      setLoading(true);
      setUsers(new Set());
    });
    client.on('message', (topic, payload) => {
      const userId = Number(topic.split('/')[2]);
      setUsers((prev) => {
        const next = new Set(prev);
        if (payload.length) {
          next.add(userId);
        } else {
          next.delete(userId);
        }
        return next;
      });
      if (userId === user?.id && !payload.length) {
        publishUser(client, userId, true);
      }
    });
    return () => {
      if (user) {
        publishUser(client, user.id, false);
      }
      client.end();
    };
  }, [user?.id]);

  return (
    <MqttContext.Provider value={{ loading, users }}>
      {props.children}
    </MqttContext.Provider>
  );
}

export function useMqttContext() {
  const context = useContext(MqttContext);
  if (!context) {
    throw new Error('useMqttContext must be used within a MqttProvider');
  }
  return context;
}
