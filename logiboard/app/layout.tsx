import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ロジボード — 社内情報共有システム',
  description: '株式会社サン・エキスプレス 社内情報共有プラットフォーム',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" className="h-full">
      <body className="h-full">{children}</body>
    </html>
  )
}
