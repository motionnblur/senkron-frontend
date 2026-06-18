'use client';

import React, { useEffect, useRef } from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/features/auth';

export default function AuthCallbackPage() {
  const router = useRouter();
  const { refetch } = useAuth();
  const processed = useRef(false);

  useEffect(() => {
    if (processed.current) return;
    processed.current = true;

    const processAuth = async () => {
      try {
        const user = await refetch();
        if (user) {
          router.push('/profile');
        } else {
          router.push('/login');
        }
      } catch (error) {
        console.error('Callback auth error:', error);
        router.push('/login');
      }
    };
    
    processAuth();
  }, [refetch, router]);

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2 }}>
      <CircularProgress size={60} thickness={4} />
      <Typography variant="h6" color="text.secondary">
        Authenticating...
      </Typography>
    </Box>
  );
}
