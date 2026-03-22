import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'ClearGive – Transparent Charity on Stellar', description: 'See exactly where every donation goes' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" /></head>
      <body style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", background: '#ffffff', color: '#0f172a', margin: 0 }}>{children}</body>
    </html>
  )
}
