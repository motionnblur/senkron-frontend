'use client';

import React, { useState } from 'react';
import { Box, TextField, IconButton } from '@mui/material';
import { Send as SendIcon } from '@mui/icons-material';

interface MessageInputProps {
  onSendMessage: (content: string) => Promise<void>;
}

export function MessageInput({ onSendMessage }: MessageInputProps) {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    setIsSubmitting(true);
    try {
      await onSendMessage(content);
      setContent('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e as any);
    }
  };

  return (
    <Box 
      component="form" 
      onSubmit={handleSubmit}
      sx={{ 
        p: 2, 
        borderTop: '1px solid', 
        borderColor: 'divider',
        bgcolor: 'background.paper'
      }}
    >
      <Box sx={{ 
        display: 'flex', 
        alignItems: 'flex-end', 
        bgcolor: 'rgba(255, 255, 255, 0.03)',
        borderRadius: 2,
        p: 1,
        border: '1px solid',
        borderColor: 'rgba(255, 255, 255, 0.1)',
        '&:focus-within': {
          borderColor: 'primary.main'
        }
      }}>
        <TextField
          fullWidth
          multiline
          maxRows={4}
          placeholder="Message..."
          variant="standard"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onKeyDown={handleKeyDown}
          slotProps={{
            input: {
              disableUnderline: true,
              sx: { px: 1, py: 0.5 }
            }
          }}
        />
        <IconButton 
          color="primary" 
          type="submit" 
          disabled={!content.trim() || isSubmitting}
          sx={{ mb: 0.5, mr: 0.5 }}
        >
          <SendIcon />
        </IconButton>
      </Box>
    </Box>
  );
}
