'use client';

import React from 'react';
import { Container, Stack, Typography, Grid, Card, CardContent, Box } from '@mui/material';
import {
  Forum as ForumIcon,
  Headphones as VoiceIcon,
  Chat as ChatIcon,
} from '@mui/icons-material';

export function FeaturesList() {
  return (
    <Container maxWidth="lg" sx={{ zIndex: 1, pb: 12 }}>
      <Stack spacing={2} sx={{ mb: 8, textAlign: 'center', alignItems: 'center' }}>
        <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>
          Built for Real-Time Conversations
        </Typography>
        <Typography variant="body1" sx={{ maxWidth: 600 }}>
          Experience rich interactions with a modern feature set designed from the ground up for seamless communication.
        </Typography>
      </Stack>

      <Grid container spacing={4}>
        {[
          {
            icon: <ForumIcon sx={{ fontSize: 32, color: '#6366f1' }} />,
            title: 'Organized Channels',
            desc: 'Keep your topics separated with custom text threads. Categorize by team, project, or general discussion.',
          },
          {
            icon: <VoiceIcon sx={{ fontSize: 32, color: '#f43f5e' }} />,
            title: 'Low-Latency Voice Rooms',
            desc: 'Hop in and out of voice channels seamlessly. Talk, screen-share, or hang out without lag.',
          },
          {
            icon: <ChatIcon sx={{ fontSize: 32, color: '#38bdf8' }} />,
            title: 'Rich Media & Markdown',
            desc: 'Share code blocks, embed files, react with custom emojis, and express yourself in rich markdown formats.',
          },
        ].map((feat, idx) => (
          <Grid size={{ xs: 12, md: 4 }} key={idx}>
            <Card sx={{ height: '100%' }}>
              <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%', justifyContent: 'space-between' }}>
                <Box>
                  <Box
                    sx={{
                      width: 56,
                      height: 56,
                      borderRadius: 3,
                      bgcolor: 'rgba(255, 255, 255, 0.04)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 3,
                      border: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {feat.icon}
                  </Box>
                  <Typography variant="h3" sx={{ fontSize: '1.25rem', mb: 1.5, fontWeight: 700 }}>
                    {feat.title}
                  </Typography>
                  <Typography variant="body1" sx={{ fontSize: '0.925rem' }}>
                    {feat.desc}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
