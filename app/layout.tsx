import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Faraz Murtaza - Portfolio',
  description: 'Personal portfolio of Faraz Murtaza',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
