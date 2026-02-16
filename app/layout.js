// app/layout.js
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { ThemeProvider } from '@/components/layout/ThemeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'John Lawford & Associates | Professional Legal Services',
  description: 'Expert legal representation with over 20 years of experience in corporate, family, and criminal law. Award-winning attorney dedicated to your success.',
  keywords: 'lawyer, attorney, legal services, law firm, legal advice',
  authors: [{ name: 'John Lawford' }],
  openGraph: {
    title: 'John Lawford & Associates',
    description: 'Expert legal representation with over 20 years of experience',
    type: 'website',
    locale: 'en_US',
    siteName: 'John Lawford & Associates',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-white dark:bg-gray-900 transition-colors duration-300`}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}