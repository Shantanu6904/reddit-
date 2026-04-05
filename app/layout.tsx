import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Noto_Sans_Devanagari } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import { DEMO_MODE } from '@/lib/demo-config'
import { DemoAuthProvider } from '@/lib/demo-auth-provider'
import './globals.css'
import PWARegister from '@/components/pwa-register'

const geist = Geist({ subsets: ["latin"] });
const geistMono = Geist_Mono({ subsets: ["latin"] });
const notoSansDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: 'MarathiVerse - मराठी साहित्य आणि कलेचे विश्व',
  description: 'एक प्लॅटफॉर्म मराठी साहित्य, कविता, कथा आणि कलेसाठी. A platform for Marathi literature and art enthusiasts.',
  keywords: ['Marathi', 'साहित्य', 'कविता', 'कथा', 'कला', 'Literature', 'Poetry', 'Stories', 'Art'],
  authors: [{ name: 'MarathiVerse Team' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'MarathiVerse',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'MarathiVerse',
  },
  openGraph: {
    title: 'MarathiVerse - मराठी साहित्य आणि कलेचे विश्व',
    description: 'एक प्लॅटफॉर्म मराठी साहित्य, कविता, कथा आणि कलेसाठी',
    type: 'website',
    locale: 'mr_IN',
  },
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#E65C1A' },
    { media: '(prefers-color-scheme: dark)', color: '#E67C3A' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="mr" suppressHydrationWarning>
      <head />
      <body className={`font-sans antialiased ${notoSansDevanagari.className}`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <DemoAuthProvider>
            {children}
            <PWARegister />
            <Toaster position="top-right" richColors closeButton />
          </DemoAuthProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
