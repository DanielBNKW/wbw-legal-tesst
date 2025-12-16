import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import Image from 'next/image'
import Link from 'next/link'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Badge } from '@/components/ui/badge'
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { notFound } from 'next/navigation';
import { Briefcase, Gavel, Building, Users, Handshake, Percent, ShieldCheck, FileText } from 'lucide-react'


const services = [
  { slug: 'corporate_law', imageId: 'blog-corporate-law', icon: <Briefcase className="h-12 w-12 text-accent" /> },
  { slug: 'litigation_arbitration', imageId: 'blog-litigation', icon: <Gavel className="h-12 w-12 text-accent" /> },
  { slug: 'real_estate', imageId: 'blog-real-estate', icon: <Building className="h-12 w-12 text-accent" /> },
  { slug: 'employment_law', imageId: 'blog-employment-law', icon: <Users className="h-12 w-12 text-accent" /> },
  { slug: 'ma', imageId: 'blog-ma', icon: <Handshake className="h-12 w-12 text-accent" /> },
  { slug: 'tax_advisory', imageId: 'blog-tax', icon: <Percent className="h-12 w-12 text-accent" /> },
  { slug: 'immigration_law', imageId: 'blog-immigration-law', icon: <ShieldCheck className="h-12 w-12 text-accent" /> },
  { slug: 'contract_law', imageId: 'blog-corporate-law', icon: <FileText className="h-12 w-12 text-accent" /> },
];

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string, lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(params.lang);
  const service = services.find((s) => s.slug === params.slug);
  if (!service) {
    return {};
  }
  const serviceDetails = dictionary.services[service.slug];
  const title = serviceDetails.title;
  const description = serviceDetails.description;

  return {
    title: `${title} | WBW Legal`,
    description: `Expert legal services in ${title.toLowerCase()} in Warsaw. ${description}`,
  };
}

export default async function ServicePage({ params }: { params: { slug: string, lang: Locale } }) {
  const dictionary = await getDictionary(params.lang)
  const service = services.find(p => p.slug === params.slug);
  
  if (!service) {
    notFound();
  }

  const serviceDetails = dictionary.services[service.slug];
  const serviceImage = PlaceHolderImages.find(p => p.id === service.imageId);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-secondary py-20 lg:py-24">
        <div className="container text-center">
          <div className="flex justify-center mb-6">{service.icon}</div>
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary dark:text-white sm:text-5xl">
            {serviceDetails.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            {serviceDetails.description}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
          <article>
              <div className="mb-8">
                  <Link href={`/${params.lang}/uslugi`} className="flex items-center text-accent hover:underline">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      {dictionary.blog_post.back_to_blog}
                  </Link>
              </div>
              
              {serviceImage && (
                  <div className="relative h-96 w-full mb-12">
                      <Image
                          src={serviceImage.imageUrl}
                          alt={serviceDetails.title}
                          fill
                          className="object-cover rounded-lg"
                          data-ai-hint={serviceImage.imageHint}
                          priority
                      />
                  </div>
              )}

              <div className="prose prose-lg dark:prose-invert max-w-none mx-auto">
                  {/* NOTE: This is a placeholder for actual content. 
                      You would typically fetch this from a CMS or have more detailed descriptions in your dictionary.
                  */}
                  <p>Our firm provides comprehensive legal support in the area of <strong>{serviceDetails.title}</strong>. We assist clients with a wide range of issues, ensuring compliance with Polish and international regulations. Our experienced team is dedicated to providing practical and effective solutions tailored to your specific needs.</p>
                  <p>Whether you are a large corporation, a small business, or an individual, we offer strategic advice to help you navigate the complexities of the legal landscape. Our services in this area include, but are not limited to, initial consultations, document drafting and review, representation in negotiations, and support in administrative or court proceedings.</p>
                  <p>We pride ourselves on our client-centric approach, aiming to build long-term relationships based on trust and a deep understanding of your objectives. Contact us to learn more about how we can assist you with your legal needs related to {serviceDetails.title}.</p>
              </div>

          </article>
      </div>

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
              <Link href={`/${params.lang}/kontakt`}>{dictionary.home.cta_banner.cta}</Link>
            </Button>
        </div>
      </section>
    </div>
  )
}
