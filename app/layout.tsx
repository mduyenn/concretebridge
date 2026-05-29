import type { Metadata, Viewport } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { Providers } from '@/components/providers'
import { Toaster } from 'sonner'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({ 
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'Concrete Bridge | Cross-Chain Yield Positions',
  description: 'Bridge yield positions across chains. Lock vault positions on Base and mint omnichain liquidity anywhere.',
  keywords: ['DeFi', 'cross-chain', 'bridge', 'yield', 'vault', 'crypto', 'Base', 'Ethereum', 'Arbitrum', 'Optimism'],
  authors: [{ name: 'Concrete Protocol' }],
  openGraph: {
    title: 'Concrete Bridge | Cross-Chain Yield Positions',
    description: 'Bridge yield positions across chains. Lock vault positions on Base and mint omnichain liquidity anywhere.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Concrete Bridge | Cross-Chain Yield Positions',
    description: 'Bridge yield positions across chains. Lock vault positions on Base and mint omnichain liquidity anywhere.',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background">
        <Providers>
          {children}
          <Toaster richColors position="bottom-right" />
        </Providers>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
