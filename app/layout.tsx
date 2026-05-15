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
  title: 'अभिव्यक्ती - मराठी साहित्य आणि कलेचे विश्व',
  description: 'अभिव्यक्ती — एक प्लॅटफॉर्म मराठी साहित्य, कविता, कथा आणि कलेसाठी. A platform for Marathi literature and art.',
  keywords: ['Marathi', 'साहित्य', 'कविता', 'कथा', 'कला', 'अभिव्यक्ती', 'Literature', 'Poetry', 'Stories', 'Art'],
  authors: [{ name: 'अभिव्यक्ती Team' }],
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'अभिव्यक्ती',
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/logo.svg', type: 'image/svg+xml', sizes: '400x120' },
    ],
    apple: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FF6B35' },
    { media: '(prefers-color-scheme: dark)', color: '#FF8533' },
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
