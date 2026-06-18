'use client';

import React from 'react';
import { Box } from '@mui/material';
import { Sidebar } from './Sidebar';
import { ChatHeader } from './ChatHeader';
import { ChatArea } from './ChatArea';

export function WorkspaceLayout() {
  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        bgcolor: 'background.default',
      }}
    >
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <Box
        sx={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0, // important for flex children to truncate text
        }}
      >
        <ChatHeader />
        <ChatArea />
      </Box>
    </Box>
  );
}
