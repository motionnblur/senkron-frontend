'use client';

import React from 'react';
import { Box, Typography, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, Avatar, IconButton } from '@mui/material';
import TagIcon from '@mui/icons-material/Tag';
import AddIcon from '@mui/icons-material/Add';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import SettingsIcon from '@mui/icons-material/Settings';
import { useAuth } from '@/features/auth';

const CHANNELS = ['general', 'random', 'frontend-team', 'backend-team', 'design'];
const DIRECT_MESSAGES = ['Alice Smith', 'Bob Johnson', 'Charlie Brown'];

export function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <Box
      sx={{
        width: 260,
        height: '100%',
        bgcolor: 'background.paper',
        borderRight: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Workspace Header */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid',
          borderColor: 'divider',
          cursor: 'pointer',
          '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.03)' },
          transition: 'background-color 0.2s',
        }}
      >
        <Typography variant="h6" fontWeight="bold" sx={{ color: 'text.primary', fontSize: '1.1rem' }}>
          Senkron Workspace
        </Typography>
        <KeyboardArrowDownIcon fontSize="small" sx={{ color: 'text.secondary' }} />
      </Box>

      {/* Scrollable Area */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: 1, '&::-webkit-scrollbar': { width: '6px' }, '&::-webkit-scrollbar-thumb': { bgcolor: 'rgba(255,255,255,0.1)', borderRadius: '10px' } }}>
        {/* Channels */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1 }}>
            <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: '0.05em' }}>
              Channels
            </Typography>
            <IconButton size="small" sx={{ color: 'text.secondary', p: 0.5 }}>
              <AddIcon fontSize="small" />
            </IconButton>
          </Box>
          <List disablePadding>
            {CHANNELS.map((channel) => (
              <ListItem key={channel} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  sx={{
                    borderRadius: 1,
                    py: 0.5,
                    px: 2,
                    '&:hover': { bgcolor: 'rgba(99, 102, 241, 0.1)' },
                    ...(channel === 'general' && { bgcolor: 'rgba(99, 102, 241, 0.15)' }),
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 28, color: channel === 'general' ? 'primary.light' : 'text.secondary' }}>
                    <TagIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={channel} 
                    primaryTypographyProps={{ 
                      fontSize: '0.9rem', 
                      fontWeight: channel === 'general' ? 600 : 400,
                      color: channel === 'general' ? 'primary.light' : 'text.secondary'
                    }} 
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>

        {/* Direct Messages */}
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 2, py: 1 }}>
            <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 600, letterSpacing: '0.05em' }}>
              Direct Messages
            </Typography>
            <IconButton size="small" sx={{ color: 'text.secondary', p: 0.5 }}>
              <AddIcon fontSize="small" />
            </IconButton>
          </Box>
          <List disablePadding>
            {DIRECT_MESSAGES.map((dm) => (
              <ListItem key={dm} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  sx={{
                    borderRadius: 1,
                    py: 0.5,
                    px: 2,
                    '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.05)' },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 32 }}>
                    <Avatar sx={{ width: 20, height: 20, bgcolor: 'secondary.main', fontSize: '0.7rem' }}>
                      {dm.charAt(0)}
                    </Avatar>
                  </ListItemIcon>
                  <ListItemText 
                    primary={dm} 
                    primaryTypographyProps={{ fontSize: '0.9rem', color: 'text.secondary' }} 
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Box>

      <Divider sx={{ borderColor: 'rgba(255,255,255,0.06)' }} />

      {/* User Profile Footer */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
          cursor: 'pointer',
          '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.03)' },
          transition: 'background-color 0.2s',
        }}
      >
        <Avatar 
          sx={{ 
            width: 36, 
            height: 36, 
            bgcolor: 'primary.dark',
            border: '2px solid',
            borderColor: 'primary.main'
          }}
        >
          {user?.displayName?.charAt(0) || user?.name?.charAt(0) || 'U'}
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="body2" fontWeight="bold" sx={{ color: 'text.primary', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.displayName || `${user?.name} ${user?.lastName}`.trim() || 'User'}
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
            {user?.email || 'Loading...'}
          </Typography>
        </Box>
        <IconButton size="small" sx={{ color: 'text.secondary' }} onClick={logout} title="Logout">
          <SettingsIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}
