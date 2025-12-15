import { Locale, i18n } from '@/i18n';
import { getDictionary } from '@/i18n/get-dictionary';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { lang: Locale };
}) {
  const dictionary = await getDictionary(params.lang);
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header lang={params.lang} dictionary={dictionary} />
      <main className="flex-grow">{children}</main>
      <Footer lang={params.lang} dictionary={dictionary} />
    </div>
  );
}
