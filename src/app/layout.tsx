import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { identity, profileData } from '@/data/profile'
import './globals.css'

export const metadata: Metadata = {
  title: `${profileData.name} · ${identity.role} | ${identity.brand}`,
  description: identity.introduction,
  icons: { icon: '/orbit.svg' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning className={`${GeistSans.variable} ${GeistMono.variable}`}>
    <body>{children}</body>
  </html>
}
