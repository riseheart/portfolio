import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { LOCALES } from '@/lib/i18n';
import { absoluteUrl, languageAlternates, SITE_URL } from '@/lib/site';
import { themeInitScript } from '@/lib/theme-script';
import { getDictionary, hasLocale } from './dictionaries';

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

/** Locale lạ → 404 (và `global-not-found` lo chuyển hướng), không cố render. */
export const dynamicParams = false;

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: LayoutProps<'/[lang]'>): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang);
  return {
    metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
    title: dict.meta.title,
    description: dict.meta.description,
    alternates: {
      canonical: absoluteUrl(`/${lang}/`),
      languages: languageAlternates(''),
    },
    openGraph: {
      type: 'website',
      locale: lang,
      title: dict.meta.title,
      description: dict.meta.description,
      url: absoluteUrl(`/${lang}/`),
      // Ảnh sinh bằng `npm run og` — chạy lại khi đổi tên, tagline hay kỹ năng.
      images: [
        {
          url: absoluteUrl(`/og-${lang}.png`),
          width: 1200,
          height: 630,
          alt: dict.meta.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.meta.title,
      description: dict.meta.description,
      images: [absoluteUrl(`/og-${lang}.png`)],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Đặt class `dark` trước khi vẽ để không nháy theme. Static export
            không đọc được cookie server-side nên phải làm ở client — xem
            `lib/theme-script.ts`. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
