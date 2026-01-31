import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'Ремонт под ключ — от 11 000 ₽/м² | Квартиры, дома, офисы',
  description: 'Качественный ремонт квартир, домов и офисов под ключ. Бесплатный замер и смета. Работаем без посредников. Звоните: +7 964 422-81-81',
  keywords: 'ремонт квартир, ремонт под ключ, косметический ремонт, капитальный ремонт, ремонт офиса',
  openGraph: {
    title: 'Ремонт под ключ — от 11 000 ₽/м²',
    description: 'Качественный ремонт квартир, домов и офисов. Бесплатный замер и смета.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
