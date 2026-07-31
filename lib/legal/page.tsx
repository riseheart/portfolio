import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { LegalDocument } from '@/components/legal/legal-document';
import { LegalHeader } from '@/components/legal/legal-header';
import { absoluteUrl } from '@/lib/site';
import { getLegalApp } from './apps';
import { LEGAL_CONTENT } from './content';
import { buildLegalDocument, formatLegalDate, type LegalKind } from './document';

/**
 * Privacy và Terms chỉ khác nhau ở `kind`, nên phần dựng trang nằm chung ở đây;
 * hai `page.tsx` chỉ còn khai `generateStaticParams` và gọi xuống.
 */

type RouteParams = Promise<{ app: string }>;

async function resolve(kind: LegalKind, params: RouteParams) {
  const { app: slug } = await params;
  const app = getLegalApp(slug);
  if (!app) return null;

  const source = kind === 'privacy' ? LEGAL_CONTENT.privacy : LEGAL_CONTENT.terms;

  return { app, source, ...buildLegalDocument({ kind, source, app }) };
}

export async function legalMetadata(kind: LegalKind, params: RouteParams): Promise<Metadata> {
  const resolved = await resolve(kind, params);
  if (!resolved) return {};
  const { app, source, sections } = resolved;

  return {
    title: `${source.title} — ${app.name}`,
    description: sections[0]?.paragraphs[0],
    // Không khai `languages`: tài liệu chỉ có một bản, không có gì để ghép.
    alternates: { canonical: absoluteUrl(`/legal/${app.slug}/${kind}/`) },
  };
}

export async function LegalPage({ kind, params }: { kind: LegalKind; params: RouteParams }) {
  const resolved = await resolve(kind, params);
  if (!resolved) notFound();
  const { app, source, sections, dataTable } = resolved;

  return (
    <>
      <LegalHeader />
      <LegalDocument
        title={source.title}
        appName={app.name}
        updatedAt={formatLegalDate(app.updatedAt)}
        version={app.version}
        labels={LEGAL_CONTENT.labels}
        sections={sections}
        dataTable={dataTable}
        backHome={LEGAL_CONTENT.backHome}
      />
    </>
  );
}
