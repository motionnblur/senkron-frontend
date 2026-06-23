'use client';

import React, { useEffect, useRef } from 'react';
import { Box, Typography, Avatar } from '@mui/material';
import { MessageResponse } from './types';

interface MessageListProps {
  messages: MessageResponse[];
}

export function MessageList({ messages }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Messages come from the API ordered by createdAt DESC (newest first).
  // So we reverse them here to show oldest at the top.
  const displayMessages = [...messages].reverse();

  return (
    <Box sx={{ flex: 1, overflowY: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 2 }}>
      {displayMessages.map((msg) => (
        <Box key={msg.id} sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
          <Avatar sx={{ width: 40, height: 40, bgcolor: 'secondary.main', fontSize: '1rem' }}>
            {msg.authorDisplayName?.[0]?.toUpperCase() || 'U'}
          </Avatar>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 0.5 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                {msg.authorDisplayName}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Typography>
            </Box>
            <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.5 }}>
              {msg.content}
            </Typography>
          </Box>
        </Box>
      ))}
      <div ref={endRef} />
    </Box>
  );
}
