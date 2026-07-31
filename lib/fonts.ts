import { Geist, Geist_Mono } from 'next/font/google';

/**
 * Site có hai root layout (`app/[lang]` và `app/legal`), cả hai cùng dựng
 * `<html>` nên cùng cần font. Khai ở một chỗ để hai nhánh không tự trôi ra khác
 * subset hay khác `display` — và để `next/font` chỉ tải về một bản.
 */

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin', 'latin-ext'],
  display: 'swap',
});

/** Class đặt lên `<html>` để hai biến CSS trên có mặt toàn trang. */
export const fontVariables = `${geistSans.variable} ${geistMono.variable}`;
