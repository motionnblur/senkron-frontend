'use client';

import React from 'react';
import {
  AppBar,
  Container,
  Toolbar,
  Stack,
  Box,
  Typography,
  Button,
  IconButton,
} from '@mui/material';
import {
  AutoAwesome as AutoAwesomeIcon,
  ArrowForward as ArrowForwardIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useAuth } from '@/features/auth';
import Link from 'next/link';

export function Navbar() {
  const { user } = useAuth();

  return (
    <AppBar position="sticky" color="transparent" elevation={0} sx={{ zIndex: 10 }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between', height: 70 }}>
          {/* Logo */}
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366f1 0%, #f43f5e 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 10px rgba(99, 102, 241, 0.3)',
              }}
            >
              <AutoAwesomeIcon sx={{ color: 'white', fontSize: 20 }} />
            </Box>
            <Typography
              variant="h6"
              component="div"
              sx={{
                fontWeight: 800,
                background: 'linear-gradient(135deg, #f8fafc 0%, #94a3b8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                letterSpacing: '0.05em',
              }}
            >
              SENKRON
            </Typography>
          </Stack>

          {/* Nav Links (Desktop) */}
          <Stack direction="row" spacing={4} sx={{ display: { xs: 'none', md: 'flex' } }}>
            {['Features', 'Integrations', 'Safety'].map((item) => (
              <Typography
                key={item}
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  cursor: 'pointer',
                  fontWeight: 500,
                  transition: 'color 0.2s',
                  '&:hover': { color: 'primary.light' },
                }}
              >
                {item}
              </Typography>
            ))}
          </Stack>

          {/* CTA / Actions */}
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            {!user && (
              <Button
                component="a"
                href="http://localhost:8080/oauth2/authorization/google"
                variant="text"
                color="inherit"
                size="small"
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  color: 'text.secondary',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                Login
              </Button>
            )}
            <Button component={Link} href="/app" variant="contained" color="primary" size="medium" endIcon={<ArrowForwardIcon />}>
              Open Senkron
            </Button>
            <IconButton color="inherit" sx={{ display: { xs: 'flex', md: 'none' } }}>
              <MenuIcon />
            </IconButton>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
