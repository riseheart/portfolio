import type { Metadata } from 'next';
import '../globals.css';
import { fontVariables } from '@/lib/fonts';
import { DEFAULT_LOCALE } from '@/lib/i18n';
import { SITE_URL } from '@/lib/site';
import { themeInitScript } from '@/lib/theme-script';

/**
 * Root layout thứ hai của site, cho nhánh `/legal/...`.
 *
 * Trang legal nằm ngoài `[lang]` vì tài liệu chỉ có một bản tiếng Anh: store
 * chỉ nhận đúng một URL cho mỗi chính sách, thêm mã ngôn ngữ vào đó là hứa một
 * bản dịch không tồn tại. Không có `app/layout.tsx` chung, nên file này tự dựng
 * `<html>`/`<body>` — xem `node_modules/next/dist/docs` mục multiple root
 * layouts. Đổi lại, chuyển giữa `/legal/...` và trang chủ là full page load,
 * chấp nhận được với hai trang tĩnh gần như không ai đi qua đi lại.
 */
export const metadata: Metadata = {
  metadataBase: SITE_URL ? new URL(SITE_URL) : undefined,
};

export default function LegalLayout({ children }: LayoutProps<'/legal'>) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      className={`${fontVariables} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Theme phải đặt trước khi vẽ để không nháy — xem `lib/theme-script.ts`. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
