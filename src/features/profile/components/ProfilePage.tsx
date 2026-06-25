'use client';

import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Avatar,
  Paper,
  Button,
  Divider,
  Stack,
  TextField,
  CircularProgress,
  Collapse,
  Alert,
  IconButton,
  Tooltip,
} from '@mui/material';
import { useAuth } from '@/features/auth';
import { api } from '@/services/api';
import Link from 'next/link';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LogoutIcon from '@mui/icons-material/Logout';
import PersonIcon from '@mui/icons-material/Person';
import EventIcon from '@mui/icons-material/Event';
import EmailIcon from '@mui/icons-material/Email';
import EditIcon from '@mui/icons-material/Edit';
import WorkIcon from '@mui/icons-material/Work';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export function ProfilePage() {
  const { user, refetch, logout } = useAuth();

  const isFirstLogin = !user?.title;

  const [editOpen, setEditOpen] = useState(isFirstLogin);
  const [nick, setNick] = useState(user?.displayName ?? '');
  const [title, setTitle] = useState(user?.title ?? '');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Keep form in sync if user data changes externally
  useEffect(() => {
    if (user) {
      setNick(user.displayName ?? '');
      setTitle(user.title ?? '');
      // Auto-open edit panel on first login (no title yet)
      if (!user.title) setEditOpen(true);
    }
  }, [user]);

  if (!user) return null;

  const joinDate = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Unknown Date';

  const avatarLetter =
    user.displayName?.charAt(0) || user.name?.charAt(0) || 'U';

  const handleSave = async () => {
    setError(null);
    setSuccess(false);

    if (!nick.trim()) {
      setError('Nickname cannot be empty.');
      return;
    }

    setSaving(true);
    try {
      const response = await api.post('/user/update-profile', {
        name: user.name,
        lastName: user.lastName,
        displayName: nick.trim(),
        title: title.trim() || null,
      });

      if (!response.ok) {
        const text = await response.text();
        setError(text || 'Failed to save profile.');
        return;
      }

      await refetch();
      setSuccess(true);
      setEditOpen(false);
      setTimeout(() => setSuccess(false), 3000);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setNick(user.displayName ?? '');
    setTitle(user.title ?? '');
    setError(null);
    setEditOpen(false);
  };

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
          background:
            'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0) 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
        }}
      />

      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 500,
          borderRadius: 4,
          border: '1px solid rgba(255, 255, 255, 0.08)',
          bgcolor: 'rgba(15, 23, 42, 0.75)',
          backdropFilter: 'blur(24px)',
          overflow: 'hidden',
          zIndex: 1,
        }}
      >
        {/* Profile Header Banner */}
        <Box
          sx={{
            position: 'relative',
            height: 120,
            background:
              'linear-gradient(135deg, rgba(99,102,241,0.6) 0%, rgba(168,85,247,0.4) 100%)',
          }}
        >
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
                background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
                fontSize: '2rem',
                fontWeight: 'bold',
                boxShadow: '0 4px 24px rgba(99,102,241,0.45)',
              }}
            >
              {avatarLetter.toUpperCase()}
            </Avatar>
          </Box>

          {/* Edit toggle button top-right */}
          <Tooltip title={editOpen ? 'Cancel editing' : 'Edit profile'}>
            <IconButton
              onClick={() => (editOpen ? handleCancel() : setEditOpen(true))}
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                right: 12,
                bgcolor: 'rgba(0,0,0,0.35)',
                color: 'white',
                backdropFilter: 'blur(8px)',
                '&:hover': { bgcolor: 'rgba(99,102,241,0.5)' },
                transition: 'background 0.2s',
              }}
            >
              {editOpen ? <CloseIcon fontSize="small" /> : <EditIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Box>

        {/* Profile Body */}
        <Box sx={{ px: 4, pt: 7, pb: 4 }}>
          {/* Display name + title */}
          <Typography variant="h5" fontWeight="bold" sx={{ color: 'text.primary', mb: 0.5 }}>
            {user.displayName || `${user.name} ${user.lastName}`.trim()}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: user.title ? 'primary.light' : 'text.disabled',
              fontWeight: 500,
              mb: 4,
              fontStyle: user.title ? 'normal' : 'italic',
            }}
          >
            {user.title || 'No title set — click ✏️ to add one'}
          </Typography>

          {/* ── Edit Form ── */}
          <Collapse in={editOpen} unmountOnExit>
            <Box
              sx={{
                mb: 3,
                p: 2.5,
                borderRadius: 3,
                bgcolor: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(99,102,241,0.25)',
              }}
            >
              <Typography
                variant="overline"
                sx={{ color: 'primary.light', fontWeight: 700, letterSpacing: 1, display: 'block', mb: 2 }}
              >
                {isFirstLogin && !user.title ? '👋 Complete your profile' : 'Edit profile'}
              </Typography>

              <Stack spacing={2}>
                <TextField
                  label="Nickname"
                  value={nick}
                  onChange={(e) => setNick(e.target.value)}
                  fullWidth
                  size="small"
                  inputProps={{ maxLength: 40 }}
                  helperText="This is how others see you"
                  disabled={saving}
                  sx={textFieldSx}
                />
                <TextField
                  label="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  fullWidth
                  size="small"
                  placeholder="e.g. Software Engineer, Designer…"
                  inputProps={{ maxLength: 60 }}
                  disabled={saving}
                  sx={textFieldSx}
                />
              </Stack>

              {error && (
                <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                  {error}
                </Alert>
              )}

              <Stack direction="row" spacing={1.5} sx={{ mt: 2.5 }}>
                <Button
                  variant="contained"
                  size="small"
                  startIcon={saving ? <CircularProgress size={14} color="inherit" /> : <CheckIcon />}
                  onClick={handleSave}
                  disabled={saving}
                  sx={{
                    borderRadius: 2,
                    background: 'linear-gradient(135deg,#6366f1,#a855f7)',
                    textTransform: 'none',
                    fontWeight: 600,
                    px: 2.5,
                    '&:hover': { opacity: 0.88 },
                  }}
                >
                  {saving ? 'Saving…' : 'Save'}
                </Button>
                <Button
                  variant="text"
                  size="small"
                  onClick={handleCancel}
                  disabled={saving}
                  sx={{ color: 'text.secondary', textTransform: 'none', borderRadius: 2 }}
                >
                  Cancel
                </Button>
              </Stack>
            </Box>
          </Collapse>

          {/* Success banner */}
          <Collapse in={success}>
            <Alert
              severity="success"
              icon={<CheckIcon fontSize="small" />}
              sx={{ mb: 3, borderRadius: 2 }}
            >
              Profile updated successfully!
            </Alert>
          </Collapse>

          {/* ── Info rows ── */}
          <Stack spacing={3}>
            <InfoRow icon={<PersonIcon />} label="Full Name">
              {`${user.name || ''} ${user.lastName || ''}`.trim() || 'Not Provided'}
            </InfoRow>

            <InfoRow icon={<WorkIcon />} label="Title">
              {user.title || '—'}
            </InfoRow>

            <InfoRow icon={<EmailIcon />} label="Email Address">
              {user.email}
            </InfoRow>

            <InfoRow icon={<EventIcon />} label="Joined Senkron">
              {joinDate}
            </InfoRow>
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
              sx={{
                borderRadius: 2,
                background: 'linear-gradient(135deg,#6366f1,#a855f7)',
                textTransform: 'none',
                fontWeight: 600,
                '&:hover': { opacity: 0.88 },
              }}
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
                borderRadius: 2,
                borderColor: 'rgba(255,255,255,0.1)',
                color: 'text.secondary',
                textTransform: 'none',
                '&:hover': {
                  borderColor: 'rgba(255,255,255,0.2)',
                  color: 'text.primary',
                  bgcolor: 'rgba(255,255,255,0.05)',
                },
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

function InfoRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
      <Box
        sx={{
          p: 1,
          borderRadius: 2,
          bgcolor: 'rgba(255,255,255,0.05)',
          display: 'flex',
          alignItems: 'center',
          color: 'text.secondary',
        }}
      >
        {icon}
      </Box>
      <Box>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.25 }}>
          {label}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 500 }}>
          {children}
        </Typography>
      </Box>
    </Box>
  );
}

const textFieldSx = {
  '& .MuiOutlinedInput-root': {
    borderRadius: 2,
    bgcolor: 'rgba(255,255,255,0.04)',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.12)' },
    '&:hover fieldset': { borderColor: 'rgba(99,102,241,0.5)' },
    '&.Mui-focused fieldset': { borderColor: '#6366f1' },
  },
  '& .MuiInputLabel-root': { color: 'text.secondary' },
  '& .MuiInputLabel-root.Mui-focused': { color: '#6366f1' },
  '& .MuiFormHelperText-root': { color: 'text.disabled' },
};
