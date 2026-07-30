import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getDictionary, hasLocale } from '@/app/[lang]/dictionaries';
import { Header } from '@/components/landing/header';
import { LegalDocument } from '@/components/legal/legal-document';
import { absoluteUrl, languageAlternates } from '@/lib/site';
import { getLegalApp } from './apps';
import {
  buildLegalDocument,
  formatLegalDate,
  type LegalKind,
  type LegalSource,
} from './document';

/**
 * Privacy và Terms chỉ khác nhau ở `kind`, nên phần dựng trang nằm chung ở đây;
 * hai `page.tsx` chỉ còn khai `generateStaticParams` và gọi xuống.
 */

type RouteParams = Promise<{ lang: string; app: string }>;

async function resolve(kind: LegalKind, params: RouteParams) {
  const { lang, app: slug } = await params;
  if (!hasLocale(lang)) return null;
  const app = getLegalApp(slug);
  if (!app) return null;

  const dict = await getDictionary(lang);
  const source: LegalSource = kind === 'privacy' ? dict.legal.privacy : dict.legal.terms;

  return { lang, app, dict, source, ...buildLegalDocument({ kind, source, app, lang }) };
}

export async function legalMetadata(kind: LegalKind, params: RouteParams): Promise<Metadata> {
  const resolved = await resolve(kind, params);
  if (!resolved) return {};
  const { lang, app, source, sections } = resolved;

  const route = `/legal/${app.slug}/${kind}`;
  return {
    title: `${source.title} — ${app.name}`,
    description: sections[0]?.paragraphs[0],
    alternates: {
      canonical: absoluteUrl(`/${lang}${route}/`),
      languages: languageAlternates(route),
    },
  };
}

export async function LegalPage({ kind, params }: { kind: LegalKind; params: RouteParams }) {
  const resolved = await resolve(kind, params);
  if (!resolved) notFound();
  const { lang, app, dict, source, sections, dataTable } = resolved;

  return (
    <>
      {/* Người dùng tới đây từ link trong app store, không qua trang chủ — cần
          header để đổi được ngôn ngữ và quay về portfolio. */}
      <Header lang={lang} dict={dict} />
      <LegalDocument
        lang={lang}
        title={source.title}
        appName={app.name}
        updatedAt={formatLegalDate(app.updatedAt, lang)}
        version={app.version}
        labels={dict.legal.labels}
        sections={sections}
        dataTable={dataTable}
        backHome={dict.legal.backHome}
      />
    </>
  );
}
