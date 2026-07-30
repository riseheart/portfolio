import 'server-only';
import { type Locale } from '@/lib/i18n';

const dictionaries = {
  vi: () => import('./dictionaries/vi.json').then((m) => m.default),
  en: () => import('./dictionaries/en.json').then((m) => m.default),
} as const;

export { isLocale as hasLocale } from '@/lib/i18n';

export const getDictionary = async (locale: Locale) => dictionaries[locale]();

export type Dictionary = Awaited<ReturnType<typeof getDictionary>>;
