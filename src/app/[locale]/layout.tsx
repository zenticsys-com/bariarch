import { notFound } from 'next/navigation'
import './globals.css'

const locales = ['en', 'bn']

export const metadata = { robots: { index: false, follow: false } }

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!locales.includes(locale)) notFound()

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  )
}
