import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from '@/components/theme-provider';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'IELTS Listening Hub — General Training Practice',
    template: '%s · IELTS Listening Hub',
  },
  description:
    'A modern, JSON-driven IELTS General Training Listening practice platform: realistic CBT test player, instant scoring, band estimates and progress tracking.',
  keywords: [
    'IELTS',
    'IELTS Listening',
    'General Training',
    'listening practice',
    'band score',
    'mock test',
  ],
  authors: [{ name: 'IELTS Listening Hub' }],
  openGraph: {
    title: 'IELTS Listening Hub',
    description:
      'Practice IELTS General Training Listening with a realistic computer-based test experience.',
    type: 'website',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F8FAFC' },
    { media: '(prefers-color-scheme: dark)', color: '#0F172A' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          Fonts load from the Google Fonts CDN at runtime (rather than via
          next/font) so the build never needs network access. To self-host
          instead, swap these links for next/font/local with downloaded .woff2
          files and keep the --font-inter / --font-jakarta vars in globals.css.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font -- root layout <head> applies these fonts globally (App Router), not per-page */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
