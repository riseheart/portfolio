import content from './content.json';
import { type LegalSource } from './document';

/**
 * Nội dung tài liệu pháp lý — chỉ có tiếng Anh.
 *
 * Không nằm trong `app/[lang]/dictionaries/` như phần còn lại của site: trang
 * legal đứng ngoài `[lang]` và không dịch. Bản dịch tiếng Việt của một chính
 * sách là một tài liệu pháp lý thứ hai phải giữ khớp từng câu với bản gốc — chi
 * phí đó không đáng cho thứ mà store chỉ nhận đúng một URL.
 */
export const LEGAL_CONTENT: {
  backHome: string;
  labels: { updated: string; version: string };
  nav: { toggleTheme: string; themeDark: string; themeLight: string };
  privacy: LegalSource;
  terms: LegalSource;
} = content;
