import { BASE_PATH } from '@/lib/i18n';

export interface ProjectCardProps {
  icon: string;
  name: string;
  tagline: string;
  description: string;
  tags: readonly string[];
  appStoreUrl?: string;
  playStoreUrl?: string;
}

export function ProjectCard({
  icon,
  name,
  tagline,
  description,
  tags,
  appStoreUrl,
  playStoreUrl,
}: ProjectCardProps) {
  return (
    <article className="group relative rounded-xl border border-border bg-background p-5 sm:p-6 hover:border-foreground/30 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full flex flex-col">
      <header className="flex items-start gap-4 mb-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${BASE_PATH}/icons/apps/${icon}.svg`}
          alt={name}
          width={48}
          height={48}
          className="size-12 rounded-xl shrink-0 transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-base sm:text-lg tracking-tight">{name}</h3>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground mt-0.5">
            {tagline}
          </p>
        </div>
      </header>
      <p className="text-sm text-foreground/80 leading-relaxed mb-4 flex-1">
        {description}
      </p>
      <ul className="flex flex-wrap gap-1.5 mb-5">
        {tags.map((tag) => (
          <li
            key={tag}
            className="inline-block px-2 py-0.5 rounded-md bg-muted text-[11px] font-medium text-muted-foreground"
          >
            {tag}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {appStoreUrl && (
          <a
            href={appStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on App Store`}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-background text-xs font-medium text-foreground hover:border-foreground/30 hover:bg-muted/40 transition-colors"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE_PATH}/icons/stores/app-store.svg`}
              alt=""
              width={16}
              height={16}
              className="size-4"
              aria-hidden="true"
            />
            App Store
          </a>
        )}
        {playStoreUrl && (
          <a
            href={playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name} on Google Play`}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md border border-border bg-background text-xs font-medium text-foreground hover:border-foreground/30 hover:bg-muted/40 transition-colors"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${BASE_PATH}/icons/stores/google-play.svg`}
              alt=""
              width={16}
              height={16}
              className="size-4"
              aria-hidden="true"
            />
            Google Play
          </a>
        )}
      </div>
    </article>
  );
}
