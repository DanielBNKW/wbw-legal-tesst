import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import Image from 'next/image'
import Link from 'next/link'
import { Card, CardContent } from '@/components/ui/card'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Badge } from '@/components/ui/badge'
import type { Metadata } from 'next';

const blogPosts = [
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
    },
    {
        slug: 'understanding-gdpr-in-poland',
        category: 'Corporate Law',
        date: 'Sep 05, 2024',
        imageId: 'blog-news'
    },
     {
        slug: 'real-estate-investment-trends-warsaw',
        category: 'Real Estate',
        date: 'Aug 19, 2024',
        imageId: 'blog-real-estate'
    },
    {
        slug: 'cross-border-litigation-challenges',
        category: 'Litigation & Arbitration',
        date: 'Jul 30, 2024',
        imageId: 'blog-litigation'
    }
]

export async function generateMetadata({ params: { lang } }: { params: { lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(lang);
  return {
    title: `${dictionary.blog_page.page_title} | WBW Legal`,
    description: dictionary.blog_page.page_subtitle,
  };
}

export default async function BlogPage({ params: { lang } }: { params: { lang: Locale } }) {
  const dictionary = await getDictionary(lang)
  
  return (
    <div className="flex flex-col">
       {/* Hero Section */}
       <section className="bg-secondary py-20 lg:py-24">
        <div className="container text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-primary dark:text-white sm:text-5xl">
            {dictionary.blog_page.page_title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            {dictionary.blog_page.page_subtitle}
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.map(item => {
                const image = PlaceHolderImages.find(p => p.id === item.imageId);
                return (
                    <Card key={item.slug} className="overflow-hidden group">
                        <Link href={`/${lang}/blog/${item.slug}`} className="block">
                            <div className="overflow-hidden">
                                {image && (
                                    <Image
                                        src={image.imageUrl}
                                        alt={dictionary.blog[item.slug].title}
                                        width={600}
                                        height={400}
                                        className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
                                        data-ai-hint={image.imageHint}
                                    />
                                )}
                            </div>
                            <CardContent className="p-6">
                                <div className="flex items-center gap-x-4 text-xs mb-2">
                                    <time dateTime={item.date} className="text-muted-foreground">{item.date}</time>
                                    <Badge variant="secondary">{item.category}</Badge>
                                </div>
                                <h3 className="font-headline text-lg font-semibold leading-6">
                                    {dictionary.blog[item.slug].title}
                                </h3>
                                <p className="mt-3 line-clamp-3 text-sm leading-6 text-muted-foreground">{dictionary.blog[item.slug].excerpt}</p>
                            </CardContent>
                        </Link>
                    </Card>
                )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
