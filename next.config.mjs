import { fileURLToPath } from 'node:url';
import { dirname } from 'node:path';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const isDev = process.env.NODE_ENV !== 'production';

const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  isDev && "'unsafe-eval'",
  'https://www.googletagmanager.com',
  'https://www.google-analytics.com',
  // Tag Manager's Preview (debug) mode, used to test tags before publishing
  'https://tagmanager.google.com',
]
  .filter(Boolean)
  .join(' ');

// Google Analytics 4 through Google Tag Manager: gtm.js and the Google tag
// (gtag/js) load from www.googletagmanager.com; GA4 sends its hits to
// www.google-analytics.com or a regional host (region1.google-analytics.com),
// and to *.analytics.google.com / analytics.google.com. No ad domains
// (doubleclick, googleadservices, Meta, TikTok): those wait for the privacy
// review, and GA4's Google signals stays off so it never needs them.
const connectSrc = [
  "'self'",
  isDev && 'ws:',
  isDev && 'wss:',
  'https://*.google-analytics.com',
  'https://analytics.google.com',
  'https://*.analytics.google.com',
  'https://*.googletagmanager.com',
  'https://api.resend.com',
  'https://emailvalidation.abstractapi.com',
]
  .filter(Boolean)
  .join(' ');

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://fonts.gstatic.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://www.googletagmanager.com https://tagmanager.google.com",
  `script-src ${scriptSrc}`,
  `connect-src ${connectSrc}`,
  "frame-src 'self' https://www.google.com https://maps.google.com https://calendar.google.com",
  "media-src 'self' blob:",
  "manifest-src 'self'",
  !isDev && 'upgrade-insecure-requests',
]
  .filter(Boolean)
  .join('; ');

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Pin the workspace root so Turbopack ignores unrelated lockfiles elsewhere
  // on the machine (e.g. a stray package-lock.json in the user's home dir).
  turbopack: { root: projectRoot },

  async redirects() {
    return [
      // Apex -> www, permanently (308). Vercel also redirects the apex at its
      // edge, but with a 307, which tells Google the move is temporary and
      // keeps it crawling both hosts. That edge status code lives in the Vercel
      // project's Domains settings and has to be changed there as well; this
      // rule is what applies whenever an apex request reaches the app.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'myhealthhaven.org' }],
        destination: 'https://www.myhealthhaven.org/:path*',
        permanent: true,
      },
      {
        source: '/contact',
        destination: '/estimate',
        permanent: true,
      },
      // Library articles moved from flat /library/[slug] to nested
      // /library/getting-started/[slug]. Preserve the original URLs.
      {
        source: '/library/is-medical-travel-right-for-me',
        destination: '/library/getting-started/is-medical-travel-right-for-me',
        permanent: true,
      },
      {
        source: '/library/how-we-vet-hospitals',
        destination: '/library/getting-started/how-we-vet-hospitals',
        permanent: true,
      },
      {
        source: '/library/talking-to-your-us-doctor',
        destination: '/library/getting-started/talking-to-your-us-doctor',
        permanent: true,
      },
      // Cost/pricing articles moved from Getting Started to the Costs &
      // Planning category. Preserve the URLs they were first published under.
      {
        source: '/library/getting-started/why-the-same-procedure-costs-less-in-mexico',
        destination: '/library/costs-and-planning/why-the-same-procedure-costs-less-in-mexico',
        permanent: true,
      },
      {
        source: '/library/getting-started/insured-but-still-paying-what-coverage-costs',
        destination: '/library/costs-and-planning/insured-but-still-paying-what-coverage-costs',
        permanent: true,
      },
      {
        source: '/library/getting-started/preventive-screening-cost-us-vs-mexico',
        destination: '/library/costs-and-planning/preventive-screening-cost-us-vs-mexico',
        permanent: true,
      },
      {
        source: '/library/getting-started/why-private-healthcare-in-mexico-can-cost-less',
        destination: '/library/costs-and-planning/why-private-healthcare-in-mexico-can-cost-less',
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value:
              'geolocation=(), microphone=(), camera=(), payment=(), usb=(), interest-cohort=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
          {
            key: 'Content-Security-Policy',
            value: contentSecurityPolicy,
          },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-site' },
        ],
      },
      {
        // Loose PDFs in public/ are reachable but linked from nowhere, so Google
        // crawls them and weighs them against the real pages. They stay served
        // for anyone sent a direct link; they just stop competing in search.
        source: '/:path*.pdf',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
      },
      {
        source: '/sitemap.xml',
        headers: [
          { key: 'Content-Type', value: 'application/xml; charset=utf-8' },
          { key: 'Cache-Control', value: 'max-age=0, s-maxage=3600' },
        ],
      },
      {
        source: '/robots.txt',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'max-age=0, s-maxage=3600' },
        ],
      },
    ];
  },
};

export default nextConfig;
