import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import type { Metadata } from 'next';
import { ContactForm } from './_components/contact-form';
import { MapPin, Phone, Mail } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(lang);
  return {
    title: `${dictionary.contact_page.page_title} | WBW Legal`,
    description: dictionary.contact_page.page_subtitle,
  };
}

export default async function ContactPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  const mapImage = PlaceHolderImages.find(p => p.id === 'warsaw-map');
  
  return (
    <div className="flex flex-col">
       {/* Hero Section */}
       <section className="bg-primary text-primary-foreground py-20 lg:py-24">
        <div className="container text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl">
            {dictionary.contact_page.page_title}
          </h1>
          <p className="mt-4 text-lg text-primary-foreground/80 max-w-3xl mx-auto">
            {dictionary.contact_page.page_subtitle}
          </p>
        </div>
      </section>

      {/* Contact Form and Details */}
      <section className="py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div>
              <h2 className="font-headline text-3xl font-bold mb-6 text-primary dark:text-white">
                {dictionary.contact_page.form_title}
              </h2>
              <ContactForm dictionary={dictionary.contact_page} />
            </div>

            {/* Contact Details */}
            <div className="space-y-8">
               <h2 className="font-headline text-3xl font-bold text-primary dark:text-white">
                {dictionary.contact_page.details_title}
              </h2>
              <div className="space-y-6 text-lg">
                <div className="flex items-start gap-4">
                  <MapPin className="h-7 w-7 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">{dictionary.contact_page.address_title}</h3>
                    <p className="text-muted-foreground">ul. Nowogrodzka 47A, 00-695 Warszawa</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="h-7 w-7 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">{dictionary.contact_page.phone_title}</h3>
                    <a href="tel:+48221234567" className="text-muted-foreground hover:text-accent">
                      +48 22 123 45 67
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="h-7 w-7 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold">{dictionary.contact_page.email_title}</h3>
                    <a href="mailto:office@wbwlegal.pl" className="text-muted-foreground hover:text-accent">
                      office@wbwlegal.pl
                    </a>
                  </div>
                </div>
              </div>

               <div className="mt-8 rounded-lg overflow-hidden shadow-xl">
                 {mapImage && (
                    <Image 
                        src={mapImage.imageUrl}
                        alt={mapImage.description}
                        width={600}
                        height={400}
                        className="w-full h-80 object-cover"
                        data-ai-hint={mapImage.imageHint}
                    />
                 )}
               </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
