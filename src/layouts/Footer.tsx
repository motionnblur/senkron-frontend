'use client';

import React from 'react';
import { Box, Container, Stack, Typography } from '@mui/material';

export function Footer() {
  return (
    <Box sx={{ mt: 'auto', borderTop: '1px solid rgba(255,255,255,0.06)', py: 6, zIndex: 1 }}>
      <Container maxWidth="lg">
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={3}
          sx={{
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            &copy; {new Date().getFullYear()} Senkron. All rights reserved. Created with Next.js & Material UI.
          </Typography>
          <Stack direction="row" spacing={3}>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', cursor: 'pointer', '&:hover': { color: 'text.primary' } }}
            >
              Privacy Policy
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', cursor: 'pointer', '&:hover': { color: 'text.primary' } }}
            >
              Terms of Service
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: 'text.secondary', cursor: 'pointer', '&:hover': { color: 'text.primary' } }}
            >
              Contact
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
