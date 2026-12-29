import type { Metadata, Viewport } from 'next'
import { assetPath } from '@/lib/site'
import './globals.css'

export const metadata: Metadata = {
  title: 'PICSEL — Two-Day Student Hackathon | VESIT-MCA & SPICE',
  description:
    'PICSEL is a two-day, offline student hackathon at VESIT Campus, Mumbai. Dates: 5–6 February 2027 (tentative).',
  generator: 'PICSEL Engine',
  openGraph: {
    title: 'PICSEL — Two-Day Student Hackathon',
    description: 'An offline student hackathon at VESIT Campus, Mumbai. Dates: 5–6 February 2027 (tentative).',
    type: 'website',
  },
  icons: {
    icon: [{ url: assetPath('/icon.svg'), type: 'image/svg+xml' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0b0d13',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-[#0b0d13] text-[#f3f5fa]">
      <body className="antialiased font-sans selection:bg-[#77c73a]/30 selection:text-white">
        {children}
      </body>
    </html>
  )
}
