/**
 * Script chạy đồng bộ trong `<head>`, TRƯỚC khi trình duyệt vẽ frame đầu tiên.
 *
 * Static export không có server nên không đọc được cookie để biết theme —
 * phải quyết định ở client. Nếu để React xử lý sau khi hydrate thì user sẽ
 * thấy nháy sáng→tối (FOUC). Đặt class ngay tại đây là cách duy nhất tránh.
 *
 * Thứ tự ưu tiên: lựa chọn đã lưu → cài đặt hệ điều hành → tối (mặc định cũ).
 */
export const THEME_STORAGE_KEY = 'theme';

export const themeInitScript = `
(function(){
  try {
    var saved = localStorage.getItem('${THEME_STORAGE_KEY}');
    var theme = saved === 'light' || saved === 'dark'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`.trim();
