'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { MessageResponse, Page } from './types';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { api } from '@/services/api';

interface ChatContainerProps {
  channelId: string;
}

export function ChatContainer({ channelId }: ChatContainerProps) {
  const [messages, setMessages] = useState<MessageResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMessages = useCallback(async () => {
    try {
      const res = await api.get(`/channels/${channelId}/messages?size=100`);
      if (res.ok) {
        const data: Page<MessageResponse> = await res.json();
        setMessages(data.content);
        setError(null);
      } else {
        if (res.status === 403) {
          setError('You are not a member of this channel. Please join first.');
        } else if (res.status === 404) {
           setError('Channel not found.');
        } else {
          setError('Failed to load messages.');
        }
      }
    } catch (e) {
      console.error(e);
      setError('An error occurred while loading messages.');
    } finally {
      setLoading(false);
    }
  }, [channelId]);

  useEffect(() => {
    setLoading(true);
    fetchMessages();
    
    // Simple polling for new messages every 5 seconds (since no websockets)
    const interval = setInterval(fetchMessages, 5000);
    return () => clearInterval(interval);
  }, [fetchMessages]);

  const handleSendMessage = async (content: string) => {
    const res = await api.post(`/channels/${channelId}/messages`, { content });
    if (res.ok) {
      const newMsg = await res.json();
      // Prepend to messages since our array is ordered DESC (newest first)
      setMessages((prev) => [newMsg, ...prev]);
    } else {
      console.error('Failed to send message');
    }
  };

  if (loading) {
    return (
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Typography color="error">{error}</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          # Channel {channelId}
        </Typography>
      </Box>
      <MessageList messages={messages} />
      <MessageInput onSendMessage={handleSendMessage} />
    </Box>
  );
}
