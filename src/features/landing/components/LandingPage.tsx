'use client';

import React from 'react';
import { Box } from '@mui/material';
import { Hero } from './Hero';
import { FeaturesList } from './FeaturesList';

export function LandingPage() {
  return (
    <Box sx={{ position: 'relative', width: '100%' }}>
      {/* Decorative Gradient Background Orbs */}
      <Box
        sx={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: '50vw',
          height: '50vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, rgba(99, 102, 241, 0) 70%)',
          filter: 'blur(60px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: '10%',
          right: '-10%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(244, 63, 94, 0.1) 0%, rgba(244, 63, 94, 0) 70%)',
          filter: 'blur(80px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Main Feature Sections */}
      <Hero />
      <FeaturesList />
    </Box>
  );
}
