import type { MetadataRoute } from 'next';
import { absoluteUrl, SITE_URL } from '@/lib/site';

// `output: 'export'` bắt buộc khai — không có server để sinh lúc request.
export const dynamic = 'force-static';

/** Sinh `robots.txt` lúc build. Cho index toàn bộ — site không có khu vực riêng tư. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    // Bỏ qua sitemap khi build tay không có SITE_URL: sitemap khai đường dẫn
    // tương đối là không hợp lệ, thà không khai còn hơn khai sai.
    sitemap: SITE_URL ? absoluteUrl('/sitemap.xml') : undefined,
  };
}
