'use client';

import React from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Grid,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  Stack,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Bolt as BoltIcon,
  Security as SecurityIcon,
  Palette as PaletteIcon,
  AutoAwesome as AutoAwesomeIcon,
  ArrowForward as ArrowForwardIcon,
  GitHub as GitHubIcon,
  Menu as MenuIcon,
} from '@mui/icons-material';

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

      {/* Navigation Bar */}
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
              {['Features', 'Architecture', 'Documentation', 'About'].map((item) => (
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
              <Button
                variant="text"
                color="inherit"
                size="small"
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  color: 'text.secondary',
                  '&:hover': { color: 'text.primary' },
                }}
              >
                Sign In
              </Button>
              <Button variant="contained" color="primary" size="medium" endIcon={<ArrowForwardIcon />}>
                Get Started
              </Button>
              <IconButton color="inherit" sx={{ display: { xs: 'flex', md: 'none' } }}>
                <MenuIcon />
              </IconButton>
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero Section */}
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
                  <BoltIcon sx={{ color: 'primary.light', fontSize: 16 }} />
                  <Typography variant="caption" sx={{ color: 'primary.light', fontWeight: 600, letterSpacing: '0.05em' }}>
                    NEXT.JS + MATERIAL UI IN ACTION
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
                Unleash the Power of{' '}
                <Box
                  component="span"
                  sx={{
                    background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 50%, #f43f5e 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  Synchronization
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
                Bootstrap premium, clean, and blazingly fast web applications with our pre-configured development stack. Designed with cutting-edge aesthetics and modular architecture.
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
                <Button variant="contained" color="primary" size="large" sx={{ py: 1.5, px: 4 }}>
                  Explore Templates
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

          {/* Hero Visual Card */}
          <Grid size={{ xs: 12, md: 5 }} sx={{ display: 'flex', justifyContent: 'center' }}>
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
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.2)' }} />
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                    SENKRON FRONTEND
                  </Typography>
                </Stack>

                <Box sx={{ mt: 4 }}>
                  <Typography variant="h3" sx={{ fontSize: '1.5rem', mb: 1, fontWeight: 700 }}>
                    Next-Gen Stack
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Equipped with responsive design systems, full Server Components optimization, and automated styling caching pipelines.
                  </Typography>
                </Box>
              </Box>

              <Box>
                <Divider sx={{ my: 2, borderColor: 'rgba(255, 255, 255, 0.08)' }} />
                <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                  <Stack direction="row" spacing={1}>
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 12,
                        fontWeight: 'bold',
                      }}
                    >
                      N
                    </Box>
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: 'secondary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 12,
                        fontWeight: 'bold',
                      }}
                    >
                      M
                    </Box>
                    <Box
                      sx={{
                        width: 24,
                        height: 24,
                        borderRadius: '50%',
                        bgcolor: 'background.default',
                        border: '1px solid rgba(255,255,255,0.2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 12,
                        fontWeight: 'bold',
                      }}
                    >
                      T
                    </Box>
                  </Stack>
                  <Typography variant="caption" sx={{ color: 'primary.light', fontWeight: 700 }}>
                    READY TO BUILD
                  </Typography>
                </Stack>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* Features Grid Section */}
      <Container maxWidth="lg" sx={{ zIndex: 1, pb: 12 }}>
        <Stack spacing={2} sx={{ mb: 8, textAlign: 'center', alignItems: 'center' }}>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.5rem' } }}>
            Engineered for Excellence
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 600 }}>
            Discover the core advantages of building with a modern component library integrated natively with Next.js App Router.
          </Typography>
        </Stack>

        <Grid container spacing={4}>
          {[
            {
              icon: <BoltIcon sx={{ fontSize: 32, color: '#6366f1' }} />,
              title: 'Lightning Fast Rendering',
              desc: 'Leverage Next.js App Router static and dynamic rendering with built-in Emotion styling server cache optimization.',
            },
            {
              icon: <PaletteIcon sx={{ fontSize: 32, color: '#f43f5e' }} />,
              title: 'Material UI Architecture',
              desc: 'Utilize thousands of production-ready components built using Google Material Design, fully custom-themed.',
            },
            {
              icon: <SecurityIcon sx={{ fontSize: 32, color: '#38bdf8' }} />,
              title: 'TypeScript Native',
              desc: 'Enjoy complete type safety across templates, component props, styling hooks, and state management.',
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

      {/* Footer */}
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
    </Box>
  );
}
