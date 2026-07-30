'use client';

import { useSyncExternalStore } from 'react';
import { THEME_STORAGE_KEY } from '@/lib/theme-script';

type Theme = 'dark' | 'light';

/**
 * Nguồn sự thật của theme là class `dark` trên `<html>` — do `themeInitScript`
 * đặt trước khi trình duyệt vẽ (static export không đọc được cookie
 * server-side).
 *
 * Đọc DOM qua `useSyncExternalStore` thay vì `useState` + `useEffect`: build
 * tĩnh không biết theme lúc render, nên mọi state khởi tạo ở client đều lệch
 * HTML. `useSyncExternalStore` sinh ra đúng cho tình huống này — render bằng
 * server snapshot rồi tự đồng bộ sau hydrate, không cảnh báo mismatch.
 */
const listeners = new Set<() => void>();

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

/** Lúc build chưa biết theme — `null` để không đặt `aria-pressed` sai. */
function getServerSnapshot(): Theme | null {
  return null;
}

interface ThemeToggleProps {
  ariaLabel: string;
  darkLabel: string;
  lightLabel: string;
}

export function ThemeToggle({ ariaLabel, darkLabel, lightLabel }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const root = document.documentElement;
    const next: Theme = root.classList.contains('dark') ? 'light' : 'dark';
    root.classList.toggle('dark', next === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Private mode / storage bị chặn — theme vẫn đổi trong phiên hiện tại.
    }
    listeners.forEach((notify) => notify());
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={ariaLabel}
      aria-pressed={theme === null ? undefined : theme === 'light'}
      className="inline-flex items-center justify-center rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors min-h-[36px] min-w-[60px]"
    >
      {/* Nhãn chọn bằng CSS chứ không bằng `theme`: đúng ngay cả trước khi JS
          tải xong, và không phụ thuộc hydrate. */}
      <span className="hidden dark:inline">{darkLabel}</span>
      <span className="inline dark:hidden">{lightLabel}</span>
    </button>
  );
}
