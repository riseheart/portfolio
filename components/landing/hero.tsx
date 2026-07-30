import Link from 'next/link';
import { type Dictionary } from '@/app/[lang]/dictionaries';

interface HeroProps {
  dict: Dictionary['hero'];
  primaryHref: string;
  secondaryHref: string;
}

export function Hero({ dict, primaryHref, secondaryHref }: HeroProps) {
  return (
    <section className="mx-auto max-w-3xl px-6 pt-24 sm:pt-32 pb-16 sm:pb-24">
      <p
        className="text-xs sm:text-sm font-medium uppercase tracking-widest text-muted-foreground mb-6 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:fill-mode-both"
        style={{ animationDelay: '0ms' }}
      >
        {dict.eyebrow}
      </p>
      <h1
        className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.05] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-700 motion-safe:fill-mode-both"
        style={{ animationDelay: '100ms' }}
      >
        {dict.name}
        <span className="text-muted-foreground">.</span>
      </h1>
      <p
        className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-xl leading-relaxed motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-700 motion-safe:fill-mode-both"
        style={{ animationDelay: '250ms' }}
      >
        {dict.tagline}
      </p>
      <div
        className="mt-10 flex flex-col sm:flex-row gap-3 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-700 motion-safe:fill-mode-both"
        style={{ animationDelay: '400ms' }}
      >
        <Link
          href={primaryHref}
          className="group inline-flex items-center justify-center rounded-md bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:bg-foreground/90 transition-colors min-h-[44px]"
        >
          {dict.ctaPrimary}
          <span
            aria-hidden="true"
            className="ml-1.5 transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </Link>
        {/* Chưa có CV thì `ctaSecondaryHref` để rỗng — điền đường dẫn vào dict
            là nút hiện lại, không phải sửa component. */}
        {secondaryHref && (
          <Link
            href={secondaryHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md border border-border bg-background px-5 py-2.5 text-sm font-medium text-foreground hover:border-foreground/30 hover:bg-muted transition-colors min-h-[44px]"
          >
            {dict.ctaSecondary}
          </Link>
        )}
      </div>
    </section>
  );
}
