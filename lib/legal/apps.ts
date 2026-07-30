import { type Locale } from '@/lib/i18n';

/**
 * Tính năng làm thay đổi nghĩa vụ pháp lý của app. Bật cờ nào thì tài liệu tự
 * chèn thêm phần tương ứng — xem `lib/legal/document.ts`.
 *
 * CHỈ bật khi bản build đã thực sự có tính năng đó. Policy mô tả thừa cũng sai
 * như mô tả thiếu: form Data safety (Play) và Privacy label (App Store) phải
 * khớp đúng bản đang phát hành.
 */
export const APP_FEATURES = ['ads', 'iap'] as const;
export type AppFeature = (typeof APP_FEATURES)[number];

export interface LegalApp {
  /** Đoạn URL: `/vi/legal/<slug>/privacy/`. Chỉ dùng chữ thường, số và dấu `-`. */
  slug: string;
  /** Tên hiển thị trong tài liệu, thay cho token `{app}`. */
  name: string;
  /** ISO `YYYY-MM-DD`. Đổi mỗi lần sửa nội dung có ảnh hưởng tới người dùng. */
  updatedAt: string;
  /** Tăng khi có thay đổi trọng yếu (kèm hỏi lại consent trong app). */
  version: string;
  features: readonly AppFeature[];
  /** Đúng bằng Data retention của Analytics trong Firebase Console. */
  analyticsRetentionMonths: 2 | 14;
}

/** Bên chịu trách nhiệm xử lý dữ liệu, dùng chung cho mọi app. */
export const PUBLISHER = {
  name: 'Lancelot',
  email: 'lancelotsupportmail@gmail.com',
  /** Nhà phát triển cá nhân khai ở mức quốc gia, không phải địa chỉ cư trú. */
  address: { vi: 'Việt Nam', en: 'Vietnam' } satisfies Record<Locale, string>,
  /** Luật áp dụng trong Điều khoản dịch vụ. */
  jurisdiction: { vi: 'Việt Nam', en: 'Vietnam' } satisfies Record<Locale, string>,
} as const;

/**
 * Mỗi app một entry. Thêm app mới → thêm object ở đây, route và sitemap tự
 * sinh, không cần đụng file nào khác.
 */
export const LEGAL_APPS: readonly LegalApp[] = [
  {
    slug: 'numo',
    // Tên ngắn cho dễ đọc trong văn bản; trên store là "Numo — 2048 Puzzle".
    name: 'Numo',
    updatedAt: '2026-07-31',
    version: '1',
    // Bản đầu chỉ có Firebase Analytics + Crashlytics + Remote Config.
    // Thêm quảng cáo → `['ads']`; thêm mua trong app → `['ads', 'iap']`.
    features: [],
    analyticsRetentionMonths: 2,
  },
];

export function getLegalApp(slug: string): LegalApp | undefined {
  return LEGAL_APPS.find((app) => app.slug === slug);
}

/** Params cho `generateStaticParams` của route `/[lang]/legal/[app]/...`. */
export function legalAppParams(): { app: string }[] {
  return LEGAL_APPS.map((app) => ({ app: app.slug }));
}
