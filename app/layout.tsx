import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import { InitialLoading } from '@/components/initial-loading'
import './globals.css'

export const metadata: Metadata = {
  title: 'Treez Enterprise - Software Development & Smart Home Solutions',
  description: 'Leading software development company specializing in AI tools, mobile applications, web platforms, and Real Estate solutions. Transform your business with cutting-edge technology.',
  keywords: 'software development, AI tools, mobile apps, web development, Real Estate, smart home automation, interior design, channel partner, business solutions',
  authors: [{ name: 'Treez Enterprise' }],
  creator: 'Treez Enterprise',
  publisher: 'Treez Enterprise',
  generator: 'Next.js',
  applicationName: 'Treez Enterprise',
  referrer: 'origin-when-cross-origin',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://treezenterprise.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Treez Enterprise - Software Development & Smart Home Solutions',
    description: 'Leading software development company specializing in AI tools, mobile applications, web platforms, and Real Estate solutions.',
    url: 'https://treezenterprise.com',
    siteName: 'Treez Enterprise',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'Treez Enterprise Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Treez Enterprise - Software Development & Smart Home Solutions',
    description: 'Leading software development company specializing in AI tools, mobile applications, web platforms, and Real Estate solutions.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`} suppressHydrationWarning>
        <InitialLoading loadingMessage="Welcome to Treez Enterprise...">
          {children}
        </InitialLoading>
        <Analytics />
      </body>
    </html>
  )
}
