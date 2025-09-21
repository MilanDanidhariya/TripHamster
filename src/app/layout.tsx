import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'TripHamster - Your Dream Travel & Wedding Destination',
  description: 'Discover amazing destinations, plan your perfect trip, and create unforgettable destination wedding experiences with TripHamster. Expert travel planning and personalized service.',
  keywords: 'travel, destination wedding, vacation planning, luxury travel, adventure tours',
  authors: [{ name: 'TripHamster Team' }],
  openGraph: {
    title: 'TripHamster - Your Dream Travel & Wedding Destination',
    description: 'Discover amazing destinations, plan your perfect trip, and create unforgettable destination wedding experiences.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TripHamster - Your Dream Travel & Wedding Destination',
    description: 'Discover amazing destinations, plan your perfect trip, and create unforgettable destination wedding experiences.',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
