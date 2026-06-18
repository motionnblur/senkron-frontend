'use client';

import React from 'react';
import { Box, Typography, IconButton, InputBase, Paper } from '@mui/material';
import TagIcon from '@mui/icons-material/Tag';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import HelpIcon from '@mui/icons-material/Help';

export function ChatHeader() {
  return (
    <Box
      sx={{
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 3,
        borderBottom: '1px solid',
        borderColor: 'divider',
        bgcolor: 'rgba(7, 10, 19, 0.7)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {/* Channel Info */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <TagIcon sx={{ color: 'text.secondary', fontSize: '1.2rem' }} />
        <Typography variant="h6" fontWeight="bold" sx={{ color: 'text.primary', fontSize: '1.1rem' }}>
          general
        </Typography>
      </Box>

      {/* Right Side Actions */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            alignItems: 'center',
            width: 250,
            height: 32,
            px: 1.5,
            bgcolor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid',
            borderColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: 1,
            transition: 'all 0.2s',
            '&:hover, &:focus-within': {
              bgcolor: 'rgba(255, 255, 255, 0.08)',
              borderColor: 'rgba(99, 102, 241, 0.5)',
            },
          }}
        >
          <SearchIcon sx={{ color: 'text.secondary', fontSize: '1.1rem', mr: 1 }} />
          <InputBase
            placeholder="Search general"
            sx={{
              ml: 1,
              flex: 1,
              color: 'text.primary',
              fontSize: '0.875rem',
              '& input': { p: 0 },
            }}
          />
        </Paper>

        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <NotificationsOutlinedIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <HelpIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}
