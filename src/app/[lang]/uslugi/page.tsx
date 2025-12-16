import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { Metadata } from 'next';
import { Briefcase, Gavel, Building, Users, Handshake, Percent, ShieldCheck, FileText } from 'lucide-react'
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const serviceIcons: { [key: string]: React.ReactNode } = {
  corporate_law: <Briefcase className="h-10 w-10 text-accent" />,
  litigation_arbitration: <Gavel className="h-10 w-10 text-accent" />,
  real_estate: <Building className="h-10 w-10 text-accent" />,
  employment_law: <Users className="h-10 w-10 text-accent" />,
  ma: <Handshake className="h-10 w-10 text-accent" />,
  tax_advisory: <Percent className="h-10 w-10 text-accent" />,
  immigration_law: <ShieldCheck className="h-10 w-10 text-accent" />,
  contract_law: <FileText className="h-10 w-10 text-accent" />,
};

const services = [
  'corporate_law',
  'litigation_arbitration',
  'real_estate',
  'employment_law',
  'ma',
  'tax_advisory',
  'immigration_law',
  'contract_law',
];

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(lang);
  return {
    title: `${dictionary.services.page_title} | WBW Legal`,
    description: dictionary.services.page_subtitle,
  };
}

export default async function ServicesPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  
  return (
    <div className="flex flex-col">
       {/* Hero Section */}
       <section className="bg-secondary py-20 lg:py-24">
        <div className="container text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary dark:text-white sm:text-5xl">
            {dictionary.services.page_title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            {dictionary.services.page_subtitle}
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            {services.map((serviceKey) => (
              <Link href={`/${lang}/uslugi/${serviceKey}`} key={serviceKey} className="flex">
                <Card id={serviceKey} className="flex flex-col w-full hover:shadow-xl transition-shadow duration-300">
                  <CardHeader className="flex-row items-center gap-4">
                    {serviceIcons[serviceKey]}
                    <CardTitle>{dictionary.services[serviceKey].title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{dictionary.services[serviceKey].description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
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
  )
}
