import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { MouseProvider } from '@/components/MouseContext'
import { ThemeProvider } from '@/components/theme-provider'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Jesus Cordoba | Ingeniero en Sistemas',
  description: 'Portafolio profesional de Jesus Cordoba - Ingeniero en Sistemas especializado en desarrollo de software, arquitectura de sistemas y soluciones tecnologicas.',
  keywords: ['ingeniero en sistemas', 'desarrollador', 'software', 'portafolio', 'tecnologia'],
  authors: [{ name: 'Jesus Cordoba' }],
  icons: {
    icon: [
      {
        url: '/sprout-l.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/sprout.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/sprout-l.png',
        type: 'image/svg+xml',
      },
    ],
    apple: '/sprout.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`scroll-smooth ${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body
        className="font-sans antialiased bg-background text-foreground"
        style={{ backgroundColor: '#FFFFFF', color: '#171A20' }}
      >
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
          <MouseProvider>
            {children}
            <Analytics />
          </MouseProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}