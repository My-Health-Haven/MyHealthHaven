'use client';

import { useEffect } from 'react';
import { Box } from '@mui/material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import AnalyticsConsent from '@/components/AnalyticsConsent';
import { captureAttribution } from '@/lib/leadTracking';

export default function MainLayout({ children }) {
  /* the page a visitor lands on, with any UTM tags and gclid, for the lead
     email (sessionStorage only; never sent to analytics) */
  useEffect(() => {
    captureAttribution();
  }, []);

  return (
    <>
      <WhatsAppWidget />
      <AnalyticsConsent />
      <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar />
        <Box component='main' sx={{ flexGrow: 1 }}>
          {children}
        </Box>
        <Footer />
      </Box>
    </>
  );
}
