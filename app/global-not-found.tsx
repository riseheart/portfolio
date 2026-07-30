import type { Metadata } from 'next';
import './globals.css';
import { BASE_PATH, DEFAULT_LOCALE } from '@/lib/i18n';
import { localeRedirectScript } from '@/lib/locale-redirect';
import { themeInitScript } from '@/lib/theme-script';

/**
 * Trang 404 cho mọi URL không khớp route nào.
 *
 * Dùng `global-not-found` chứ không phải `not-found`: root layout của site nằm
 * trong segment động (`app/[lang]/layout.tsx`), nên không có layout chung nào
 * để dựng 404 lên trên — đây đúng là trường hợp Next khuyến nghị dùng file này.
 * Đổi lại, nó phải tự trả về nguyên một tài liệu HTML.
 *
 * Nội dung để tiếng Anh vì đây là ngôn ngữ mặc định: ai tới được đây thường là
 * do URL hỏng, chưa xác định được họ muốn đọc thứ tiếng nào.
 */
export const metadata: Metadata = {
  title: '404 — Page not found',
  robots: { index: false, follow: false },
};

export default function GlobalNotFound() {
  return (
    <html lang={DEFAULT_LOCALE} suppressHydrationWarning>
      <head>
        {/* Chạy trước khi vẽ: `/jp/...` được đưa về `/en/...` mà người dùng
            không kịp thấy trang 404 nhấp nháy. */}
        <script dangerouslySetInnerHTML={{ __html: localeRedirectScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col items-center justify-center gap-4 px-6 text-center bg-background text-foreground antialiased">
        <p className="text-sm font-mono text-muted-foreground">404</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Page not found</h1>
        <p className="text-muted-foreground max-w-md leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <a
          href={`${BASE_PATH}/${DEFAULT_LOCALE}/`}
          className="mt-2 inline-block rounded-md border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-muted/40 transition-colors"
        >
          ← Back home
        </a>
      </body>
    </html>
  );
}
