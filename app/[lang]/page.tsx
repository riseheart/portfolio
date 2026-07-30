import { notFound } from 'next/navigation';
import { getDictionary, hasLocale } from './dictionaries';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Hero } from '@/components/landing/hero';
import { About } from '@/components/landing/about';
import { Skills } from '@/components/landing/skills';
import { Projects } from '@/components/landing/projects';
import { FadeUp } from '@/components/landing/fade-up';

export default async function HomePage({ params }: PageProps<'/[lang]'>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  const emailLink = dict.social.find((s) => s.icon === 'email')?.href ?? '#';

  return (
    <>
      <Header lang={lang} dict={dict} />
      <main className="flex-1">
        <Hero
          dict={dict.hero}
          primaryHref={emailLink}
          secondaryHref={dict.hero.ctaSecondaryHref}
        />
        <FadeUp>
          <About dict={dict.about} />
        </FadeUp>
        <FadeUp delay={80}>
          <Skills dict={dict.skills} />
        </FadeUp>
        <FadeUp delay={160}>
          <Projects dict={dict.projects} />
        </FadeUp>
      </main>
      <Footer dict={dict} />
    </>
  );
}
