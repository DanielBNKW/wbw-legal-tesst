import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import type { Metadata } from 'next';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin, Mail, Phone, Briefcase, Languages, Award } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const team = [
  { 
    id: 'wladyslaw-bienkowski', 
    name: 'Władysław Bieńkowski', 
    imageId: 'team-headshot-wladyslaw'
  },
  { 
    id: 'agata-jeszczyna', 
    name: 'Agata Jeszczyna', 
    imageId: 'team-headshot-agata'
  },
  { 
    id: 'natalia-tymoshenko', 
    name: 'Natalia Tymoshenko', 
    imageId: 'team-headshot-natalia'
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
            {team.map((member) => {
              const memberInfo = dictionary.team[member.id];
              const memberImage = PlaceHolderImages.find(p => p.id === member.imageId);
              return (
                <Card id={member.id} key={member.id} className="overflow-hidden shadow-lg">
                   <div className="grid grid-cols-1 md:grid-cols-12">
                        <div className="md:col-span-3">
                          {memberImage && (
                            <Image 
                              src={memberImage.imageUrl}
                              alt={member.name}
                              width={400}
                              height={500}
                              className="h-full w-full object-cover"
                              data-ai-hint={memberImage.imageHint}
                            />
                          )}
                        </div>
                        <div className="p-8 md:p-10 md:col-span-9">
                             <h2 className="font-headline text-3xl font-bold text-primary dark:text-white">{member.name}</h2>
                             <p className="text-accent text-lg font-semibold mt-1">{memberInfo.title}</p>
                             
                             <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground mt-4 border-b pb-6">
                                <a href={`mailto:${memberInfo.email}`} className="flex items-center hover:text-accent">
                                    <Mail className="mr-2 h-4 w-4"/> {memberInfo.email}
                                </a>
                                <a href={`tel:${memberInfo.phone.replace(/\s/g, '')}`} className="flex items-center hover:text-accent">
                                    <Phone className="mr-2 h-4 w-4"/> {memberInfo.phone}
                                </a>
                                <a href={memberInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-accent">
                                    <Linkedin className="mr-2 h-4 w-4" /> {dictionary.team_page.view_linkedin}
                                </a>
                             </div>

                             <div className="mt-6 prose prose-slate dark:prose-invert max-w-none text-muted-foreground space-y-4">
                                <p>{memberInfo.bio.p1}</p>
                                <p>{memberInfo.bio.p2}</p>
                                <p>{memberInfo.bio.p3}</p>
                             </div>

                            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
                                <div>
                                    <h3 className="font-headline font-semibold text-primary dark:text-white mb-3">{dictionary.team_page.expertise_areas}</h3>
                                    <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                        {memberInfo.expertise.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-headline font-semibold text-primary dark:text-white mb-3">{dictionary.team_page.languages}</h3>
                                     <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                        {memberInfo.languages.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </div>
                                <div>
                                    <h3 className="font-headline font-semibold text-primary dark:text-white mb-3">{dictionary.team_page.memberships}</h3>
                                     <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                        {memberInfo.memberships.map((item, i) => <li key={i}>{item}</li>)}
                                    </ul>
                                </div>
                            </div>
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
