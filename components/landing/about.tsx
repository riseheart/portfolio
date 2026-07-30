import { type Dictionary } from '@/app/[lang]/dictionaries';

interface AboutProps {
  dict: Dictionary['about'];
}

export function About({ dict }: AboutProps) {
  return (
    <section id="about" className="mx-auto max-w-3xl px-6 py-16 sm:py-24 scroll-mt-20">
      <h2 className="text-xs sm:text-sm font-medium uppercase tracking-widest text-muted-foreground mb-8">
        {dict.title}
      </h2>
      <div className="space-y-5 text-base sm:text-lg text-foreground/90 leading-relaxed max-w-2xl">
        {dict.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}
