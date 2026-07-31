import { BASE_PATH, DEFAULT_LOCALE, LOCALES } from './i18n';

/**
 * Script chạy trong `<head>` của trang 404, trước khi trình duyệt vẽ.
 *
 * Static export không có server để redirect, nên việc "URL mang mã ngôn ngữ lạ
 * → đưa về ngôn ngữ mặc định" phải làm ở client. GitHub Pages trả `404.html`
 * cho mọi đường dẫn không tồn tại, nên file này là nơi duy nhất bắt được
 * `/jp/projects/`.
 *
 * Quy tắc:
 * - `/jp/...` (mã ngôn ngữ không hỗ trợ) → thay bằng `/en/...`, giữ nguyên phần
 *   còn lại để người dùng tới đúng trang họ muốn xem.
 * - `/contact` (không phải mã ngôn ngữ) → `/en/contact`.
 * - `/en/khong-ton-tai` → không đụng vào: đây là 404 thật, redirect nữa thì lặp.
 * - `/legal/...` → không đụng vào: nhánh này cố tình đứng ngoài `[lang]`.
 *
 * `BASE_PATH` được nhúng lúc build vì trang 404 phục vụ cho đường dẫn bất kỳ,
 * không thể tự suy ra mình đang nằm dưới prefix nào.
 */
export const localeRedirectScript = `
(function () {
  var supported = ${JSON.stringify(LOCALES)};
  var fallback = ${JSON.stringify(DEFAULT_LOCALE)};
  var basePath = ${JSON.stringify(BASE_PATH)};

  try {
    var path = location.pathname;
    var rest = path.indexOf(basePath) === 0 ? path.slice(basePath.length) : path;
    var segments = rest.split('/').filter(Boolean);
    var first = (segments[0] || '').toLowerCase();

    // Locale hợp lệ nghĩa là trang thật sự không tồn tại — để 404 hiển thị.
    if (supported.indexOf(first) !== -1) return;

    // Tài liệu pháp lý không có bản dịch: chèn locale vào chỉ tạo ra một URL
    // khác cũng 404, sau khi đã đổi thanh địa chỉ của người dùng.
    if (first === 'legal') return;

    // Asset thiếu (/favicon.ico, /robots.txt) — chuyển hướng chỉ tổ vô nghĩa.
    if (first.indexOf('.') !== -1) return;

    // Trông như mã ngôn ngữ (jp, fr, zh-cn) thì thay, còn lại thì chèn thêm.
    if (/^[a-z]{2}(-[a-z0-9]+)*$/.test(first)) segments.shift();
    segments.unshift(fallback);

    var target = basePath + '/' + segments.join('/') + '/' + location.search + location.hash;
    if (target !== path + location.search + location.hash) location.replace(target);
  } catch (e) {
    // Lỗi bất ngờ thì cứ để nguyên trang 404, đừng làm hỏng thêm.
  }
})();
`;
