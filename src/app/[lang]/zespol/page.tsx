import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { Metadata } from 'next';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Linkedin } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const team = [
  { 
    id: 'wladyslaw-bienkowski', 
    name: 'Władysław Bieńkowski', 
    titleKey: 'founder_managing_partner', 
    imageId: 'team-headshot-wladyslaw',
    bioKey: 'wladyslaw_bio'
  },
  { 
    id: 'agata-jeszczyna', 
    name: 'Agata Jeszczyna', 
    titleKey: 'senior_associate', 
    imageId: 'team-headshot-agata',
    bioKey: 'agata_bio'
  },
  { 
    id: 'natalia-tymoshenko', 
    name: 'Natalia Tymoshenko', 
    titleKey: 'associate', 
    imageId: 'team-headshot-natalia',
    bioKey: 'natalia_bio'
  },
];

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(lang);
  return {
    title: `${dictionary.team_page.page_title} | WBW Legal`,
    description: dictionary.team_page.page_subtitle,
  };
}


export default async function TeamPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  
  return (
    <div className="flex flex-col">
       {/* Hero Section */}
       <section className="bg-secondary py-20 lg:py-24">
        <div className="container text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary dark:text-white sm:text-5xl">
            {dictionary.team_page.page_title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            {dictionary.team_page.page_subtitle}
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 lg:py-24">
        <div className="container">
          <div className="space-y-20">
            {team.map((member, index) => {
              const image = PlaceHolderImages.find(p => p.id === member.imageId);
              return (
                <Card id={member.id} key={member.id} className="overflow-hidden">
                   <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 items-center ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
                        <div className={`flex justify-center items-center p-8 bg-secondary md:col-span-1 ${index % 2 !== 0 ? 'md:order-last' : ''}`}>
                            {image && (
                                <Avatar className="h-48 w-48 border-4 border-accent">
                                    <AvatarImage src={image.imageUrl} alt={member.name} data-ai-hint={image.imageHint}/>
                                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                        <div className="p-8 md:col-span-2">
                             <h2 className="font-headline text-3xl font-bold">{member.name}</h2>
                             <p className="text-accent text-lg font-semibold mt-1">{dictionary.team[member.id].title}</p>
                             <div className="mt-4 prose dark:prose-invert max-w-none text-muted-foreground">
                                <p>{dictionary.team[member.id].bio}</p>
                             </div>
                             <Button asChild variant="ghost" className="mt-4 p-0">
                                <a href="#" target="_blank" rel="noopener noreferrer" className="text-accent">
                                    <Linkedin className="mr-2 h-5 w-5" /> {dictionary.team_page.view_linkedin}
                                </a>
                             </Button>
                        </div>
                   </div>
                </Card>
              )
            })}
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
