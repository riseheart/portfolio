import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { LEGAL_APPS } from '@/lib/legal/apps';
import { absoluteUrl, languageAlternates } from '@/lib/site';

// `output: 'export'` bắt buộc khai — không có server để sinh lúc request.
export const dynamic = 'force-static';

/** Route sau locale — thêm route tĩnh mới thì khai ở đây. */
const ROUTES = [
  { path: '', priority: 1 },
  // Legal sinh theo `LEGAL_APPS`, thêm app mới không phải sửa file này.
  ...LEGAL_APPS.flatMap((app) =>
    ['privacy', 'terms'].map((doc) => ({ path: `/legal/${app.slug}/${doc}`, priority: 0.3 })),
  ),
] as const;

/**
 * Sinh `sitemap.xml` lúc build (static export hỗ trợ). Mỗi trang khai kèm
 * `alternates.languages` để Google ghép đúng bản vi/en với nhau.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return ROUTES.flatMap(({ path, priority }) =>
    LOCALES.map((lang) => ({
      url: absoluteUrl(`/${lang}${path}/`),
      lastModified,
      priority,
      alternates: { languages: languageAlternates(path) },
    })),
  );
}
