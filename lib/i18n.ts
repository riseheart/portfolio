/**
 * Prefix khi site không nằm ở gốc domain (GitHub Pages với repo tên riêng).
 * `<Link>` và `next/font` tự thêm prefix; asset tham chiếu bằng đường dẫn
 * tuyệt đối trong JSX thì KHÔNG — phải tự nối hằng số này.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export const LOCALES = ['vi', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
/**
 * Ngôn ngữ dùng khi không xác định được lựa chọn của người xem: trình duyệt
 * không khai `vi`, hoặc URL mang mã ngôn ngữ không hỗ trợ (vd `/jp/...`).
 * `public/index.html` và `app/global-not-found.tsx` đều fallback về đây.
 */
export const DEFAULT_LOCALE: Locale = 'en';

export const isLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/**
 * Per-locale display metadata. `flag` matches the SVG filename in
 * `public/icons/flags/{flag}.svg` (downloaded from Iconify `circle-flags:`).
 */
export const LOCALE_META: Record<Locale, { code: string; flag: string }> = {
  vi: { code: 'VI', flag: 'vn' },
  en: { code: 'EN', flag: 'gb' },
};
