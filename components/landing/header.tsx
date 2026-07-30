import Link from 'next/link';
import { type Locale } from '@/lib/i18n';
import { type Dictionary } from '@/app/[lang]/dictionaries';
import { LangSwitcher } from './lang-switcher';
import { ThemeToggle } from './theme-toggle';

interface HeaderProps {
  lang: Locale;
  dict: Dictionary;
}

export function Header({ lang, dict }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-3xl px-6 py-4 flex items-center justify-between gap-3">
        <Link
          href={`/${lang}`}
          className="text-sm font-semibold tracking-tight hover:text-muted-foreground transition-colors"
        >
          {dict.hero.name}
        </Link>
        <div className="flex items-center gap-2 shrink-0">
          <LangSwitcher current={lang} ariaLabel={dict.nav.switchLangAria} />
          <ThemeToggle
            ariaLabel={dict.nav.toggleTheme}
            darkLabel={dict.nav.themeDark}
            lightLabel={dict.nav.themeLight}
          />
        </div>
      </div>
    </header>
  );
}
