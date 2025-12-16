import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Trophy, Users, Languages, ArrowRight, Briefcase, Gavel, Building, Handshake, Percent, ShieldCheck, FileText } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

const services = [
  { key: 'corporate_law', icon: <Building className="h-10 w-10 text-accent" /> },
  { key: 'litigation_arbitration', icon: <Gavel className="h-10 w-10 text-accent" /> },
  { key: 'real_estate', icon: <Briefcase className="h-10 w-10 text-accent" /> },
  { key: 'employment_law', icon: <Users className="h-10 w-10 text-accent" /> },
  { key: 'ma', icon: <Handshake className="h-10 w-10 text-accent" /> },
  { key: 'tax_advisory', icon: <Percent className="h-10 w-10 text-accent" /> },
  { key: 'immigration_law', icon: <ShieldCheck className="h-10 w-10 text-accent" /> },
  { key: 'contract_law', icon: <FileText className="h-10 w-10 text-accent" /> },
];

const team = [
  { id: 'wladyslaw-bienkowski', name: 'Władysław Bieńkowski', titleKey: 'founder_managing_partner', imageId: 'team-headshot-wladyslaw'},
  { id: 'agata-jeszczyna', name: 'Agata Jeszczyna', titleKey: 'senior_associate', imageId: 'team-headshot-agata'},
  { id: 'natalia-tymoshenko', name: 'Natalia Tymoshenko', titleKey: 'associate', imageId: 'team-headshot-natalia'},
]

const newsItems = [
    {
        slug: 'recent-changes-polish-corporate-governance',
        category: 'Corporate Law',
        date: 'Nov 15, 2024',
        imageId: 'blog-corporate-law'
    },
    {
        slug: 'navigating-ma-transactions-poland',
        category: 'M&A',
        date: 'Oct 22, 2024',
        imageId: 'blog-ma'
    },
    {
        slug: 'employment-law-update-remote-work',
        category: 'Employment Law',
        date: 'Oct 10, 2024',
        imageId: 'blog-employment-law'
    }
]


export default async function Home({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  const heroImage = PlaceHolderImages.find(p => p.id === 'warsaw-skyline-dusk');
  
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[600px] w-full">
        {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
             />
        )}
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative z-10 flex h-full items-center justify-center text-center text-primary-foreground">
          <div className="container max-w-4xl animate-fade-in-up">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              {dictionary.home.hero.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-primary-foreground/80">
              {dictionary.home.hero.subtitle}
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button asChild size="lg" style={{backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))"}}>
                <Link href={`/${lang}/kontakt`}>{dictionary.home.hero.cta_primary}</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Link href={`/${lang}/uslugi`}>{dictionary.home.hero.cta_secondary}</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Summary Section */}
      <section className="py-20 lg:py-24 bg-secondary">
        <div className="container">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary dark:text-white sm:text-4xl">
              {dictionary.home.about_summary.title}
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              {dictionary.home.about_summary.content}
            </p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Trophy className="h-10 w-10 text-accent mx-auto" />
                <h3 className="mt-4 font-headline text-xl font-semibold">{dictionary.home.about_summary.stat1_title}</h3>
                <p className="mt-1 text-muted-foreground">{dictionary.home.about_summary.stat1_desc}</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Users className="h-10 w-10 text-accent mx-auto" />
                <h3 className="mt-4 font-headline text-xl font-semibold">{dictionary.home.about_summary.stat2_title}</h3>
                <p className="mt-1 text-muted-foreground">{dictionary.home.about_summary.stat2_desc}</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Languages className="h-10 w-10 text-accent mx-auto" />
                <h3 className="mt-4 font-headline text-xl font-semibold">{dictionary.home.about_summary.stat3_title}</h3>
                <p className="mt-1 text-muted-foreground">{dictionary.home.about_summary.stat3_desc}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="bg-background py-20 lg:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
             <h2 className="font-headline text-3xl font-bold tracking-tight text-primary dark:text-white sm:text-4xl">
              {dictionary.home.services_overview.title}
            </h2>
             <p className="mt-4 text-lg text-muted-foreground">{dictionary.services.page_subtitle}</p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card key={service.key} className="transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl text-center">
                <CardHeader className="items-center">
                  {service.icon}
                  <CardTitle className="text-xl mt-4">{dictionary.services[service.key].title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4 text-sm">{dictionary.services[service.key].description}</p>
                   <Button asChild variant="link" className="p-0 text-accent">
                    <Link href={`/${lang}/uslugi#${service.key}`}>
                      {dictionary.home.services_overview.learn_more} <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* Team Teaser */}
      <section className="bg-secondary py-20 lg:py-24">
        <div className="container">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary dark:text-white sm:text-4xl">
                {dictionary.home.team_teaser.title}
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">{dictionary.home.team_teaser.subtitle}</p>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {team.map(member => {
              const image = PlaceHolderImages.find(p => p.id === member.imageId);
              return (
                <Card key={member.id} className="overflow-hidden group">
                  <div className="aspect-[4/3] bg-secondary overflow-hidden">
                    {image && (
                      <Image
                        src={image.imageUrl}
                        alt={member.name}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                        data-ai-hint={image.imageHint}
                      />
                    )}
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-headline text-xl font-semibold">{member.name}</h3>
                    <p className="text-muted-foreground mt-1">{dictionary.team[member.id].title}</p>
                    <Button asChild variant="link" className="mt-4 text-accent">
                      <Link href={`/${lang}/zespol#${member.id}`}>
                        {dictionary.home.team_teaser.view_profile} <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Recent News/Blog */}
      <section className="bg-background py-20 lg:py-24">
        <div className="container">
           <div className="flex justify-between items-center mb-12">
            <h2 className="font-headline text-3xl font-bold tracking-tight text-primary dark:text-white sm:text-4xl">
              {dictionary.home.news.title}
            </h2>
            <Button asChild variant="outline">
              <Link href={`/${lang}/blog`}>{dictionary.home.news.view_all}</Link>
            </Button>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {newsItems.map(item => {
                const image = PlaceHolderImages.find(p => p.id === item.imageId);
                return (
                    <Card key={item.slug} className="overflow-hidden">
                        {image && (
                             <Image
                                src={image.imageUrl}
                                alt={dictionary.blog[item.slug].title}
                                width={600}
                                height={400}
                                className="w-full h-48 object-cover"
                                data-ai-hint={image.imageHint}
                            />
                        )}
                        <CardContent className="p-6">
                            <div className="flex items-center gap-x-4 text-xs mb-2">
                                <time dateTime={item.date} className="text-muted-foreground">{item.date}</time>
                                <Badge variant="secondary">{item.category}</Badge>
                            </div>
                            <h3 className="font-headline text-lg font-semibold leading-6 group-hover:text-gray-600">
                                <Link href={`/${lang}/blog/${item.slug}`}>
                                    <span className="absolute inset-0" />
                                    {dictionary.blog[item.slug].title}
                                </Link>
                            </h3>
                            <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{dictionary.blog[item.slug].excerpt}</p>
                        </CardContent>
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
