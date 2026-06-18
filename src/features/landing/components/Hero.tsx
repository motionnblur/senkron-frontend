'use client';

import React from 'react';
import { Container, Grid, Stack, Box, Typography, Button } from '@mui/material';
import { Chat as ChatIcon, GitHub as GitHubIcon } from '@mui/icons-material';
import Link from 'next/link';
import { HeroVisual } from './HeroVisual';

export function Hero() {
  return (
    <Container maxWidth="lg" sx={{ zIndex: 1, position: 'relative', pt: { xs: 8, md: 14 }, pb: { xs: 8, md: 12 } }}>
      <Grid container spacing={6} sx={{ alignItems: 'center' }}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Stack spacing={4} sx={{ textAlign: { xs: 'center', md: 'left' } }}>
            {/* Badge */}
            <Box sx={{ display: 'inline-flex', alignSelf: { xs: 'center', md: 'flex-start' } }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  px: 2,
                  py: 0.75,
                  borderRadius: 100,
                  bgcolor: 'rgba(99, 102, 241, 0.1)',
                  border: '1px solid rgba(99, 102, 241, 0.2)',
                }}
              >
                <ChatIcon sx={{ color: 'primary.light', fontSize: 16 }} />
                <Typography variant="caption" sx={{ color: 'primary.light', fontWeight: 600, letterSpacing: '0.05em' }}>
                  YOUR NEW REAL-TIME HOME
                </Typography>
              </Box>
            </Box>

            {/* Title */}
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.25rem' },
                fontWeight: 900,
                letterSpacing: '-0.03em',
                lineHeight: 1.1,
              }}
            >
              Where Communities{' '}
              <Box
                component="span"
                sx={{
                  background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #f43f5e 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Connect & Sync
              </Box>
            </Typography>

            {/* Subtitle */}
            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1rem', md: '1.15rem' },
                color: 'text.secondary',
                maxWidth: 600,
                mx: { xs: 'auto', md: 0 },
              }}
            >
              Connect with your communities, teams, and friends. A blazingly fast, secure, and beautiful messaging experience built with organized text channels, voice hubs, and real-time synchronization.
            </Typography>

            {/* Buttons */}
            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={2}
              sx={{
                pt: 2,
                justifyContent: { xs: 'center', md: 'flex-start' },
              }}
            >
              <Button component={Link} href="/app" variant="contained" color="primary" size="large" sx={{ py: 1.5, px: 4 }}>
                Launch in Browser
              </Button>
              <Button
                variant="outlined"
                color="primary"
                size="large"
                sx={{ py: 1.5, px: 4, color: 'text.primary' }}
                startIcon={<GitHubIcon />}
              >
                View Github
              </Button>
            </Stack>
          </Stack>
        </Grid>

        {/* Hero Visual Card (Mock Chat Preview) */}
        <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', justifyContent: 'center' }}>
          <HeroVisual />
        </Grid>
      </Grid>
    </Container>
  );
}
