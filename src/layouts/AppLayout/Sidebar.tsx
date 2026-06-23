'use client';

import React, { useEffect, useState } from 'react';
import { 
  Box, 
  Typography, 
  List, 
  ListItem, 
  ListItemButton, 
  ListItemIcon, 
  ListItemText,
  Divider,
  IconButton,
  Avatar
} from '@mui/material';
import { Tag as TagIcon, Add as AddIcon, Logout as LogoutIcon } from '@mui/icons-material';
import { useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/features/auth';
import { ChannelResponse, CreateChannelModal } from '@/features/channels';
import { api } from '@/services/api';

export function Sidebar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const params = useParams();
  const [channels, setChannels] = useState<ChannelResponse[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeChannelId = params.channelId as string;

  const fetchChannels = async () => {
    try {
      const res = await api.get('/channels');
      if (res.ok) {
        const data = await res.json();
        setChannels(data);
      }
    } catch (e) {
      console.error('Failed to fetch channels', e);
    }
  };

  useEffect(() => {
    fetchChannels();
  }, []);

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
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" sx={{ fontWeight: 800, flex: 1 }}>
          Senkron
        </Typography>
      </Box>

      {/* Channels List */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', px: 2, mt: 2, mb: 1 }}>
          <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 600, flex: 1 }}>
            Channels
          </Typography>
          <IconButton size="small" onClick={() => setIsModalOpen(true)}>
            <AddIcon fontSize="small" />
          </IconButton>
        </Box>
        <List dense>
          {channels.map((channel) => (
            <ListItem key={channel.id} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={activeChannelId === channel.id.toString()}
                onClick={() => router.push(`/app/${channel.id}`)}
                sx={{
                  borderRadius: 1,
                  '&.Mui-selected': {
                    bgcolor: 'primary.dark',
                    '&:hover': { bgcolor: 'primary.main' }
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <TagIcon fontSize="small" sx={{ color: 'text.secondary' }} />
                </ListItemIcon>
                <ListItemText 
                  primary={channel.name} 
                  sx={{ 
                    '& .MuiListItemText-primary': {
                      fontWeight: activeChannelId === channel.id.toString() ? 600 : 400 
                    }
                  }} 
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* User Profile */}
      <Box sx={{ p: 2, borderTop: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar sx={{ width: 36, height: 36, bgcolor: 'primary.main' }}>
          {user?.name?.[0] || 'U'}
        </Avatar>
        <Box sx={{ flex: 1, overflow: 'hidden' }}>
          <Typography variant="subtitle2" noWrap>
            {user?.displayName || `${user?.name} ${user?.lastName}`}
          </Typography>
          <Typography variant="caption" color="text.secondary" noWrap>
            {user?.email}
          </Typography>
        </Box>
        <IconButton size="small" onClick={logout} title="Logout">
          <LogoutIcon fontSize="small" />
        </IconButton>
      </Box>

      <CreateChannelModal 
        open={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchChannels} 
      />
    </Box>
  );
}
