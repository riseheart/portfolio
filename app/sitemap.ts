import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { LEGAL_APPS } from '@/lib/legal/apps';
import { absoluteUrl, languageAlternates } from '@/lib/site';

// `output: 'export'` bắt buộc khai — không có server để sinh lúc request.
export const dynamic = 'force-static';

/** Route song ngữ, sinh một bản cho mỗi locale. */
const LOCALIZED_ROUTES = [{ path: '', priority: 1 }] as const;

/**
 * Sinh `sitemap.xml` lúc build (static export hỗ trợ). Trang song ngữ khai kèm
 * `alternates.languages` để Google ghép đúng bản vi/en với nhau; trang legal
 * chỉ có một bản tiếng Anh nên đứng riêng, không có gì để ghép.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...LOCALIZED_ROUTES.flatMap(({ path, priority }) =>
      LOCALES.map((lang) => ({
        url: absoluteUrl(`/${lang}${path}/`),
        lastModified,
        priority,
        alternates: { languages: languageAlternates(path) },
      })),
    ),
    // Sinh theo `LEGAL_APPS`, thêm app mới không phải sửa file này.
    ...LEGAL_APPS.flatMap((app) =>
      ['privacy', 'terms'].map((doc) => ({
        url: absoluteUrl(`/legal/${app.slug}/${doc}/`),
        // Ngày sửa nội dung thật, không phải lúc build: tài liệu pháp lý đổi
        // hiếm, khai `new Date()` mỗi lần deploy là nói dối crawler.
        lastModified: new Date(`${app.updatedAt}T00:00:00Z`),
        priority: 0.3,
      })),
    ),
  ];
}
