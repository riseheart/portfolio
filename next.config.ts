import type { NextConfig } from 'next';

/**
 * Static export cho GitHub Pages.
 *
 * `basePath` phụ thuộc tên repo:
 * - Repo `<username>.github.io` hoặc custom domain → để trống.
 * - Repo tên khác (vd `portfolio`) → site nằm ở `/portfolio`, phải set
 *   `NEXT_PUBLIC_BASE_PATH=/portfolio` lúc build (workflow đã tự lo).
 *
 * Dùng tiền tố `NEXT_PUBLIC_` để client component cũng đọc được — cần cho asset
 * tham chiếu bằng đường dẫn tuyệt đối (vd cờ trong lang-switcher), thứ mà Next
 * KHÔNG tự thêm prefix như với `<Link>`.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const nextConfig: NextConfig = {
  output: 'export',

  experimental: {
    // Bật `app/global-not-found.tsx` — trang 404 cho URL không khớp route nào.
    // Cần vì root layout nằm trong segment động `[lang]`, không có layout chung
    // để dựng `not-found.tsx` thông thường lên trên.
    globalNotFound: true,
  },

  // `/vi/legal/numo/privacy` → `out/vi/legal/numo/privacy/index.html`. Không có nó thì
  // GitHub Pages phải đoán đuôi `.html`, link nội bộ dễ 404.
  trailingSlash: true,

  basePath,

  images: {
    // Không có server để tối ưu ảnh lúc request.
    unoptimized: true,
  },
};

export default nextConfig;
