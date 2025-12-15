import Link from 'next/link';
import { Logo } from '../logo';
import { Linkedin, Twitter, Facebook } from 'lucide-react';
import { type Dictionary } from '@/i18n/get-dictionary';
import { type Locale } from '@/i18n';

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

export function Footer({ lang, dictionary }: { lang: Locale; dictionary: Dictionary }) {
  const { navigation, footer, services: serviceDict } = dictionary;
  
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: About */}
          <div className="space-y-4">
            <Logo lang={lang} />
            <p className="text-sm">
              {footer.tagline}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">{footer.quick_links}</h3>
            <ul className="space-y-2">
              <li><Link href={`/${lang}/o-nas`} className="hover:text-accent">{navigation.about}</Link></li>
              <li><Link href={`/${lang}/uslugi`} className="hover:text-accent">{navigation.services}</Link></li>
              <li><Link href={`/${lang}/zespol`} className="hover:text-accent">{navigation.team}</Link></li>
              <li><Link href={`/${lang}/blog`} className="hover:text-accent">{navigation.blog}</Link></li>
              <li><Link href={`/${lang}/kontakt`} className="hover:text-accent">{navigation.contact}</Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">{navigation.services}</h3>
            <ul className="space-y-2">
              {services.map(serviceKey => (
                 <li key={serviceKey}>
                    <Link href={`/${lang}/uslugi#${serviceKey}`} className="hover:text-accent">
                      {serviceDict[serviceKey].title}
                    </Link>
                  </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div className="space-y-4">
            <h3 className="font-headline text-lg font-semibold">{navigation.contact}</h3>
            <address className="not-italic space-y-2">
              <p>ul. Nowogrodzka 47A, 00-695 Warszawa</p>
              <p>
                <a href="tel:+48221234567" className="hover:text-accent">
                  +48 22 123 45 67
                </a>
              </p>
              <p>
                <a href="mailto:office@wbwlegal.pl" className="hover:text-accent">
                  office@wbwlegal.pl
                </a>
              </p>
            </address>
            <div className="flex space-x-4">
              <a href="#" aria-label="LinkedIn" className="hover:text-accent"><Linkedin size={20} /></a>
              <a href="#" aria-label="Twitter" className="hover:text-accent"><Twitter size={20} /></a>
              <a href="#" aria-label="Facebook" className="hover:text-accent"><Facebook size={20} /></a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>{footer.copyright}</p>
          <div className="mt-2 space-x-4">
            <Link href="#" className="hover:text-accent">{footer.privacy_policy}</Link>
            <Link href="#" className="hover:text-accent">{footer.sitemap}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
