import { type Dictionary } from '@/app/[lang]/dictionaries';
import { SOCIAL_ICONS } from '@/lib/icons';

interface FooterProps {
  dict: Dictionary;
}

/**
 * Không có link Privacy/Terms ở đây: tài liệu pháp lý thuộc về từng app
 * (`/[lang]/legal/[app]/...`), không phải về trang portfolio này — bản thân
 * site tĩnh không thu thập dữ liệu gì của người xem.
 */
export function Footer({ dict }: FooterProps) {
  return (
    <footer className="border-t border-border mt-24 sm:mt-32">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <ul className="flex flex-wrap justify-center gap-3 mb-8">
          {dict.social.map((item) => {
            const brand = SOCIAL_ICONS[item.icon];
            const Icon = brand?.Icon;
            const external = !item.href.startsWith('mailto:');
            // Tooltip của nút email hiện thẳng địa chỉ: `mailto:` không mở được
            // trên máy chưa gán ứng dụng mail, người xem vẫn đọc và copy được.
            // `aria-label` giữ nhãn ngắn — screen reader đọc địa chỉ thì lê thê.
            const tooltip = external ? item.label : item.href.slice('mailto:'.length);
            return (
              <li key={item.icon}>
                <a
                  href={item.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={tooltip}
                  className="group inline-flex items-center justify-center size-11 rounded-md border border-border bg-background text-foreground hover:border-foreground/30 hover:bg-muted/40 hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300"
                >
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      style={brand.color ? { color: brand.color } : undefined}
                      className="size-5 transition-transform duration-300 group-hover:scale-110"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>
        <div className="text-center text-xs text-muted-foreground">
          {dict.footer.copyright}
        </div>
      </div>
    </footer>
  );
}
