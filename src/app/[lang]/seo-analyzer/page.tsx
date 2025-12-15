import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import { SeoAnalyzerClient } from './_components/seo-analyzer-client';
import type { Metadata } from 'next';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(lang);
  return {
    title: `${dictionary.seo_analyzer.page_title} | WBW Legal`,
    description: dictionary.seo_analyzer.page_description,
  };
}


export default async function SeoAnalyzerPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  
  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-primary dark:text-white sm:text-5xl">
          {dictionary.seo_analyzer.page_title}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          {dictionary.seo_analyzer.page_subtitle}
        </p>
      </div>
      
      <SeoAnalyzerClient dictionary={dictionary.seo_analyzer} />
    </div>
  )
}
