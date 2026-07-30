'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BASE_PATH, isLocale, LOCALE_META, type Locale } from '@/lib/i18n';

interface LangSwitcherProps {
  current: Locale;
  ariaLabel: string;
}

export function LangSwitcher({ current, ariaLabel }: LangSwitcherProps) {
  const pathname = usePathname() ?? `/${current}`;
  const target: Locale = current === 'vi' ? 'en' : 'vi';
  // Nhãn là ngôn ngữ ĐANG xem, link dẫn sang ngôn ngữ kia. Hiện nhãn của ngôn
  // ngữ đích thì người xem không biết mình đang ở bản nào.
  const currentMeta = LOCALE_META[current];

  const segments = pathname.split('/');
  if (segments.length > 1 && isLocale(segments[1])) {
    segments[1] = target;
  } else {
    segments.splice(1, 0, target);
  }
  const href = segments.join('/') || `/${target}`;

  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className="group inline-flex items-center justify-center gap-1.5 rounded-md border border-border bg-background pl-2 pr-3 py-1.5 text-xs font-medium text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:bg-muted/40 transition-colors min-h-[36px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE_PATH}/icons/flags/${currentMeta.flag}.svg`}
        alt=""
        width={18}
        height={18}
        className="size-[18px] rounded-full transition-transform group-hover:scale-110"
        aria-hidden="true"
      />
      <span>{currentMeta.code}</span>
    </Link>
  );
}
