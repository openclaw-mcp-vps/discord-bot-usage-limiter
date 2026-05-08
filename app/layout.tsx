import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BotGuard — Rate Limit Discord Bots Per User & Server',
  description: 'Middleware SDK and dashboard for Discord bot developers to enforce usage quotas, prevent abuse, and manage costs at scale.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="202d35cc-ac95-413c-806c-157a6ae18ccf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
