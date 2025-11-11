import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'FitForge - Forje Seu Corpo Ideal',
  description: 'Transforme seu corpo com IA avançada. Treinos personalizados, dieta inteligente e acompanhamento completo.',
  manifest: '/manifest.json',
  themeColor: '#8B5CF6',
  viewport: 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'FitForge'
  },
  icons: {
    icon: '/icon.svg',
    apple: '/icon-192.png'
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={inter.variable}>
      <head>
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="FitForge" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="font-inter bg-[#0A0D1A] text-[#E8EBF7] overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}