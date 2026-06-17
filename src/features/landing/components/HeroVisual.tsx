'use client';

import React from 'react';
import { Box, Stack, Typography, Divider } from '@mui/material';

export function HeroVisual() {
  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        maxWidth: 420,
        aspectRatio: '1 / 1',
        borderRadius: 5,
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(244, 63, 94, 0.05) 100%)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        padding: 4,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
        transform: 'perspective(1000px) rotateY(-5deg) rotateX(5deg)',
        transition: 'transform 0.5s ease',
        '&:hover': {
          transform: 'perspective(1000px) rotateY(0deg) rotateX(0deg)',
        },
      }}
    >
      <Box>
        {/* Header Mock */}
        <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: '#22c55e' }} />
            <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              # general-chat
            </Typography>
          </Stack>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
            SENKRON SPACE
          </Typography>
        </Stack>

        {/* Message Mock List */}
        <Box sx={{ mt: 3 }}>
          <Stack spacing={2}>
            <Box>
              <Typography variant="caption" sx={{ color: 'primary.light', fontWeight: 700 }}>
                alex_dev
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.primary', mt: 0.5 }}>
                Hey team! Did we deploy the new low-latency voice channels? 🎧
              </Typography>
            </Box>
            <Box>
              <Typography variant="caption" sx={{ color: 'secondary.light', fontWeight: 700 }}>
                sarah_design
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.primary', mt: 0.5 }}>
                Yes! Just tested it. The audio streaming has virtually zero delay. The UI feels super smooth.
              </Typography>
            </Box>
          </Stack>
        </Box>
      </Box>

      {/* Input Mock */}
      <Box>
        <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.08)' }} />
        <Box
          sx={{
            bgcolor: 'rgba(0,0,0,0.2)',
            borderRadius: 2,
            p: 1.5,
            border: '1px solid rgba(255,255,255,0.05)',
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Message # general-chat...
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
