'use client';

import React from 'react';
import { Box } from '@mui/material';
import { Navbar, Footer } from '@/layouts';
import { LandingPage } from '@/features/landing';

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.default',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <Navbar />
      <LandingPage />
      <Footer />
    </Box>
  );
}
