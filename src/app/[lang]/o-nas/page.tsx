import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Trophy, Scale, Globe } from 'lucide-react'
import type { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(lang);
  return {
    title: `${dictionary.about.page_title} | WBW Legal`,
    description: dictionary.about.page_subtitle,
  };
}

export default async function AboutPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  const heroImage = PlaceHolderImages.find(p => p.id === 'modern-office-interior');
  const aboutImage = PlaceHolderImages.find(p => p.id === 'warsaw-old-town');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[400px] w-full bg-primary/80">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover mix-blend-multiply"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="relative z-10 flex h-full items-center justify-center text-center text-primary-foreground">
          <div className="container max-w-4xl animate-fade-in-up">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {dictionary.about.page_title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/80">
              {dictionary.about.page_subtitle}
            </p>
          </div>
        </div>
      </section>

      {/* Firm History & Mission Section */}
      <section className="py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-6">
              <h2 className="font-headline text-3xl font-bold tracking-tight text-primary dark:text-white sm:text-4xl">
                {dictionary.about.history_title}
              </h2>
              <p className="text-lg text-muted-foreground">{dictionary.about.history_content_p1}</p>
              <p className="text-muted-foreground">{dictionary.about.history_content_p2}</p>
            </div>
            <div>
              {aboutImage && (
                <Image
                  src={aboutImage.imageUrl}
                  alt={aboutImage.description}
                  width={600}
                  height={400}
                  className="rounded-lg shadow-xl"
                  data-ai-hint={aboutImage.imageHint}
                />
              )}
            </div>
          </div>
        </div>
      </section>
      
      {/* Values Section */}
       <section className="bg-secondary py-20 lg:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
             <h2 className="font-headline text-3xl font-bold tracking-tight text-primary dark:text-white sm:text-4xl">
              {dictionary.about.values_title}
            </h2>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
            <div className="flex flex-col items-center text-center">
              <Scale className="h-12 w-12 text-accent" />
              <h3 className="mt-6 font-headline text-xl font-semibold">{dictionary.about.value1_title}</h3>
              <p className="mt-2 text-muted-foreground">{dictionary.about.value1_desc}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Trophy className="h-12 w-12 text-accent" />
              <h3 className="mt-6 font-headline text-xl font-semibold">{dictionary.about.value2_title}</h3>
              <p className="mt-2 text-muted-foreground">{dictionary.about.value2_desc}</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Globe className="h-12 w-12 text-accent" />
              <h3 className="mt-6 font-headline text-xl font-semibold">{dictionary.about.value3_title}</h3>
              <p className="mt-2 text-muted-foreground">{dictionary.about.value3_desc}</p>
            </div>
          </div>
        </div>
      </section>

       {/* CTA Banner */}
       <section className="bg-primary text-primary-foreground">
        <div className="container py-20 text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              {dictionary.home.cta_banner.title}
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80">
              {dictionary.home.cta_banner.text}
            </p>
            <Button asChild size="lg" className="mt-8" style={{backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))"}}>
              <Link href={`/${lang}/kontakt`}>{dictionary.home.cta_banner.cta}</Link>
            </Button>
        </div>
      </section>
    </div>
  );
}
