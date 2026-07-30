import { type Dictionary } from '@/app/[lang]/dictionaries';
import { ProjectCard, type ProjectCardProps } from './project-card';

interface ProjectsProps {
  dict: Dictionary['projects'];
}

export function Projects({ dict }: ProjectsProps) {
  // Danh sách rỗng trong JSON làm TypeScript suy ra `never[]`; khai kiểu ở đây
  // để mục Dự án trống vẫn build được và item vẫn có type khi thêm lại.
  const items: readonly ProjectCardProps[] = dict.items;
  const hasItems = items.length > 0;
  return (
    <section id="projects" className="mx-auto max-w-5xl px-6 py-16 sm:py-24 scroll-mt-20">
      <h2 className="text-xs sm:text-sm font-medium uppercase tracking-widest text-muted-foreground mb-8">
        {dict.title}
      </h2>
      {hasItems ? (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item, i) => (
            <li
              key={item.name}
              style={{ animationDelay: `${i * 80}ms` }}
              className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500 motion-safe:fill-mode-both"
            >
              <ProjectCard {...item} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-lg border border-dashed border-border px-6 py-12 text-center">
          <p className="text-sm font-medium text-foreground/80">{dict.soon}</p>
          <p className="mt-2 text-sm text-muted-foreground max-w-md mx-auto">
            {dict.empty}
          </p>
        </div>
      )}
    </section>
  );
}
