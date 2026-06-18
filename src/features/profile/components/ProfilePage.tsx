'use client';

import React from 'react';
import { Box, Typography, Avatar, Paper, Button, Divider, Stack } from '@mui/material';
import { useAuth } from '@/features/auth';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import EmailIcon from '@mui/icons-material/Email';

export function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) {
    return null; // The layout should handle redirecting unauthenticated users
  }

  // Formatting date nicely
  const joinDate = user.createdAt 
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Unknown Date';

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
        p: 3,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Decorative Background Glow */}
      <Box
        sx={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '60vw',
          height: '60vw',
          maxWidth: 600,
          maxHeight: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, rgba(99, 102, 241, 0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 480,
          borderRadius: 4,
          border: '1px solid rgba(255, 255, 255, 0.08)',
          bgcolor: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(20px)',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        {/* Profile Header (Banner + Avatar) */}
        <Box sx={{ position: 'relative', height: 120, bgcolor: 'primary.dark' }}>
          <Box
            sx={{
              position: 'absolute',
              bottom: -40,
              left: 32,
              p: 0.5,
              borderRadius: '50%',
              bgcolor: 'rgba(15, 23, 42, 1)',
            }}
          >
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.main',
                fontSize: '2rem',
                fontWeight: 'bold',
                boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
              }}
            >
              {user.displayName?.charAt(0) || user.name?.charAt(0) || 'U'}
            </Avatar>
          </Box>
        </Box>

        {/* Profile Body */}
        <Box sx={{ px: 4, pt: 7, pb: 4 }}>
          <Typography variant="h4" fontWeight="bold" sx={{ color: 'text.primary', mb: 0.5 }}>
            {user.displayName || `${user.name} ${user.lastName}`.trim()}
          </Typography>
          <Typography variant="body1" sx={{ color: 'primary.light', fontWeight: 500, mb: 4 }}>
            Software Engineer
          </Typography>

          <Stack spacing={3}>
            {/* Detail Row: Full Name */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)' }}>
                <PersonIcon sx={{ color: 'text.secondary' }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                  Full Name
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                  {`${user.name || ''} ${user.lastName || ''}`.trim() || 'Not Provided'}
                </Typography>
              </Box>
            </Box>

            {/* Detail Row: Email */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)' }}>
                <EmailIcon sx={{ color: 'text.secondary' }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                  Email Address
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                  {user.email}
                </Typography>
              </Box>
            </Box>

            {/* Detail Row: Join Date */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'rgba(255,255,255,0.05)' }}>
                <EventIcon sx={{ color: 'text.secondary' }} />
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                  Joined Senkron
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
                  {joinDate}
                </Typography>
              </Box>
            </Box>
          </Stack>

          <Divider sx={{ my: 4, borderColor: 'rgba(255,255,255,0.06)' }} />

          {/* Actions */}
          <Stack spacing={2}>
            <Button
              component={Link}
              href="/app"
              variant="contained"
              color="primary"
              size="large"
              endIcon={<ArrowForwardIcon />}
              fullWidth
            >
              Open Workspace
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              size="large"
              startIcon={<LogoutIcon />}
              onClick={logout}
              fullWidth
              sx={{
                borderColor: 'rgba(255,255,255,0.1)',
                color: 'text.secondary',
                '&:hover': { borderColor: 'rgba(255,255,255,0.2)', color: 'text.primary', bgcolor: 'rgba(255,255,255,0.05)' },
              }}
            >
              Sign Out
            </Button>
          </Stack>
        </Box>
      </Paper>
    </Box>
  );
}
