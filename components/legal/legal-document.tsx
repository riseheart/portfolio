import Link from 'next/link';
import { DEFAULT_LOCALE } from '@/lib/i18n';
import { type LegalDataTable, type LegalSection } from '@/lib/legal/document';

interface LegalDocumentProps {
  title: string;
  appName: string;
  updatedAt: string;
  version: string;
  labels: { updated: string; version: string };
  sections: readonly LegalSection[];
  /** Bảng dữ liệu thu thập — chèn vào cuối section có `id` là `collect`. */
  dataTable?: LegalDataTable;
  backHome: string;
}

/**
 * Layout dùng chung cho Privacy Policy và Terms of Service.
 *
 * Nội dung nằm hoàn toàn trong `lib/legal/content.json` — sửa văn bản thì sửa
 * JSON, không đụng component. Sections đã được `buildLegalDocument` ghép sẵn
 * theo tính năng của app.
 */
export function LegalDocument({
  title,
  appName,
  updatedAt,
  version,
  labels,
  sections,
  dataTable,
  backHome,
}: LegalDocumentProps) {
  return (
    <main className="flex-1 mx-auto w-full max-w-3xl px-6 py-16 sm:py-24">
      <header className="pb-8 mb-10 border-b border-border">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-3 text-base text-muted-foreground">{appName}</p>
        <p className="mt-1 text-sm text-muted-foreground">
          {labels.updated}: {updatedAt} · {labels.version} {version}
        </p>
      </header>

      {sections.map((section, index) => (
        <section key={section.id} className="mb-10 scroll-mt-24" id={section.id}>
          {/* Đánh số ở đây, không trong JSON: bật một module là chèn thêm mục,
              số viết tay sẽ sai ngay. */}
          <h2 className="text-lg sm:text-xl font-semibold tracking-tight mb-3">
            {index + 1}. {section.heading}
          </h2>

          {section.paragraphs.map((text, i) => (
            <p key={i} className="text-muted-foreground leading-relaxed mb-3">
              {text}
            </p>
          ))}

          {section.list.length > 0 && (
            <ul className="list-disc pl-5 mb-3 space-y-1.5 text-muted-foreground leading-relaxed">
              {section.list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}

          {section.id === 'collect' && dataTable && (
            // Bảng rộng hơn màn hình điện thoại — cuộn trong khung riêng để
            // body không bị cuộn ngang.
            <div className="my-4 -mx-6 px-6 overflow-x-auto">
              <table className="w-full min-w-[34rem] border-collapse text-sm">
                <thead>
                  <tr>
                    {dataTable.head.map((h) => (
                      <th
                        key={h}
                        scope="col"
                        className="border border-border bg-muted/40 px-3 py-2 text-left font-semibold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {dataTable.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td
                          key={j}
                          className="border border-border px-3 py-2 align-top text-muted-foreground"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section.note && (
            <p className="rounded-md border border-border border-l-2 border-l-foreground/40 bg-muted/30 px-4 py-3 text-sm text-muted-foreground leading-relaxed">
              {section.note}
            </p>
          )}
        </section>
      ))}

      {/* Tài liệu không dịch, nhưng portfolio thì có — đưa về bản tiếng Anh
          cho khớp thứ tiếng người đọc vừa đọc. */}
      <Link
        href={`/${DEFAULT_LOCALE}`}
        className="inline-block mt-4 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
      >
        {backHome}
      </Link>
    </main>
  );
}
