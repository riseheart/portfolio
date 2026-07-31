import Link from 'next/link';
import { ThemeToggle } from '@/components/landing/theme-toggle';
import { DEFAULT_LOCALE } from '@/lib/i18n';
import { LEGAL_CONTENT } from '@/lib/legal/content';
import { PUBLISHER } from '@/lib/legal/apps';

/**
 * Header của trang legal.
 *
 * Giống header trang chủ nhưng bỏ nút đổi ngôn ngữ: tài liệu chỉ có một bản
 * tiếng Anh, để nút đó lại là hứa một thứ không tồn tại. Người dùng tới đây từ
 * link trong app store chứ không qua trang chủ, nên vẫn cần lối quay về
 * portfolio và nút đổi theme.
 */
export function LegalHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-3xl px-6 py-4 flex items-center justify-between gap-3">
        <Link
          href={`/${DEFAULT_LOCALE}`}
          className="text-sm font-semibold tracking-tight hover:text-muted-foreground transition-colors"
        >
          {PUBLISHER.name}
        </Link>
        <ThemeToggle
          ariaLabel={LEGAL_CONTENT.nav.toggleTheme}
          darkLabel={LEGAL_CONTENT.nav.themeDark}
          lightLabel={LEGAL_CONTENT.nav.themeLight}
        />
      </div>
    </header>
  );
}
