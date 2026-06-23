'use client';

import React from 'react';
import { Box, Typography } from '@mui/material';
import { AutoAwesome as AutoAwesomeIcon } from '@mui/icons-material';

export default function AppPage() {
  return (
    <Box 
      sx={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center',
        bgcolor: 'background.default',
        color: 'text.secondary',
        height: '100%'
      }}
    >
      <AutoAwesomeIcon sx={{ fontSize: 64, mb: 2, opacity: 0.2 }} />
      <Typography variant="h5" sx={{ fontWeight: 600, color: 'text.primary', mb: 1 }}>
        Welcome to Senkron
      </Typography>
      <Typography>
        Select a channel from the sidebar or create a new one to start messaging.
      </Typography>
    </Box>
  );
}
