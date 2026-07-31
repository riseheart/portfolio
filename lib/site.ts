import { LOCALES, type Locale } from './i18n';

/**
 * URL gốc của site, dùng cho `metadataBase`, `hreflang`, sitemap và robots.
 *
 * Workflow deploy tự set từ `${{ steps.pages.outputs.base_url }}`. Build tay ở
 * máy không có biến này → để rỗng, metadata dùng đường dẫn tương đối (vẫn hợp
 * lệ, chỉ thiếu URL tuyệt đối cho crawler).
 *
 * Dùng custom domain thì đổi biến này, không cần sửa code.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? '').replace(/\/$/, '');

/** Đường dẫn tuyệt đối tới một route (đã gồm basePath vì `SITE_URL` chứa nó). */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return SITE_URL ? `${SITE_URL}${clean}` : clean;
}

/**
 * Bản đồ `hreflang` cho một trang: mỗi locale trỏ tới bản dịch tương ứng.
 * Giúp Google hiểu `/vi/...` và `/en/...` là hai bản của cùng nội dung, tránh
 * bị coi là trùng lặp.
 *
 * Chỉ dùng cho trang có đủ hai bản — trang legal chỉ có tiếng Anh nên đứng
 * ngoài `[lang]` và không gọi hàm này.
 *
 * @param route đường dẫn sau locale, vd `/projects` hoặc `` (trang chủ)
 */
export function languageAlternates(route: string): Record<string, string> {
  return Object.fromEntries(
    LOCALES.map((locale: Locale) => [locale, absoluteUrl(`/${locale}${route}/`)]),
  );
}
