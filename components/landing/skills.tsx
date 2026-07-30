import { type Dictionary } from '@/app/[lang]/dictionaries';
import { BASE_PATH } from '@/lib/i18n';

interface SkillsProps {
  dict: Dictionary['skills'];
}

export function Skills({ dict }: SkillsProps) {
  return (
    <section id="skills" className="mx-auto max-w-3xl px-6 py-16 sm:py-24 scroll-mt-20">
      <h2 className="text-xs sm:text-sm font-medium uppercase tracking-widest text-muted-foreground mb-8">
        {dict.title}
      </h2>
      <ul className="grid grid-cols-3 sm:grid-cols-5 gap-3">
        {dict.items.map((item, i) => (
          <li
            key={item.name}
            style={{ animationDelay: `${i * 60}ms` }}
            className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500 motion-safe:fill-mode-both"
          >
            <div className="group flex flex-col items-center justify-center gap-3 p-4 sm:p-5 rounded-lg border border-border bg-background hover:border-foreground/30 hover:bg-muted/40 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300 min-h-[100px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${BASE_PATH}/icons/tech/${item.icon}.svg`}
                alt={item.name}
                width={32}
                height={32}
                className="size-8 sm:size-9 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-[-4deg]"
                loading="lazy"
              />
              <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors text-center">
                {item.name}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
