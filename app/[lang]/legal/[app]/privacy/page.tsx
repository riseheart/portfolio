import type { Metadata } from 'next';
import { legalAppParams } from '@/lib/legal/apps';
import { LegalPage, legalMetadata } from '@/lib/legal/page';

/** Slug lạ → 404 (và `global-not-found` lo chuyển hướng), không cố render. */
export const dynamicParams = false;

export function generateStaticParams() {
  return legalAppParams();
}

export function generateMetadata({
  params,
}: PageProps<'/[lang]/legal/[app]/privacy'>): Promise<Metadata> {
  return legalMetadata('privacy', params);
}

export default function PrivacyPage({ params }: PageProps<'/[lang]/legal/[app]/privacy'>) {
  return <LegalPage kind="privacy" params={params} />;
}
