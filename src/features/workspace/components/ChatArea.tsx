'use client';

import React from 'react';
import { Box, Typography, Avatar, InputBase, IconButton, Paper } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAlt';
import AttachFileIcon from '@mui/icons-material/AttachFile';

const MOCK_MESSAGES = [
  { id: 1, user: 'Alice Smith', avatar: 'A', time: '10:30 AM', content: 'Hey everyone! Welcome to the new Senkron workspace.' },
  { id: 2, user: 'Bob Johnson', avatar: 'B', time: '10:32 AM', content: 'Looks amazing! The dark mode is super sleek.' },
  { id: 3, user: 'Charlie Brown', avatar: 'C', time: '10:45 AM', content: 'Are we using WebSockets for real-time updates?' },
];

export function ChatArea() {
  return (
    <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
      {/* Messages List */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: 3, display: 'flex', flexDirection: 'column', gap: 3 }}>
        {MOCK_MESSAGES.map((msg) => (
          <Box key={msg.id} sx={{ display: 'flex', gap: 2, '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.02)' }, p: 1, borderRadius: 1, transition: 'background-color 0.2s' }}>
            <Avatar sx={{ width: 40, height: 40, bgcolor: 'secondary.main' }}>
              {msg.avatar}
            </Avatar>
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 0.5 }}>
                <Typography variant="subtitle2" fontWeight="bold" sx={{ color: 'text.primary' }}>
                  {msg.user}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  {msg.time}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: 'text.primary' }}>
                {msg.content}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>

      {/* Message Input */}
      <Box sx={{ p: 2, px: 3, pb: 3 }}>
        <Paper
          elevation={0}
          sx={{
            p: '2px 4px',
            display: 'flex',
            alignItems: 'center',
            width: '100%',
            bgcolor: 'rgba(15, 23, 42, 0.6)',
            border: '1px solid',
            borderColor: 'rgba(255, 255, 255, 0.12)',
            borderRadius: 2,
            transition: 'border-color 0.2s',
            '&:focus-within': {
              borderColor: 'primary.main',
            },
          }}
        >
          <IconButton sx={{ p: '10px', color: 'text.secondary' }}>
            <AttachFileIcon />
          </IconButton>
          <InputBase
            sx={{ ml: 1, flex: 1, color: 'text.primary' }}
            placeholder="Message #general"
            multiline
            maxRows={4}
          />
          <IconButton sx={{ p: '10px', color: 'text.secondary' }}>
            <SentimentSatisfiedAltIcon />
          </IconButton>
          <IconButton color="primary" sx={{ p: '10px' }}>
            <SendIcon />
          </IconButton>
        </Paper>
      </Box>
    </Box>
  );
}
