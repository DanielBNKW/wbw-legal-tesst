import { getDictionary } from '@/i18n/get-dictionary'
import { Locale } from '@/i18n'
import Image from 'next/image'
import Link from 'next/link'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import type { Metadata } from 'next';
import { ArrowLeft } from 'lucide-react'

const blogPosts = [
    { slug: 'recent-changes-polish-corporate-governance', category: 'Corporate Law', date: 'Nov 15, 2024', imageId: 'blog-corporate-law', author: 'agata-jeszczyna' },
    { slug: 'navigating-ma-transactions-poland', category: 'M&A', date: 'Oct 22, 2024', imageId: 'blog-ma', author: 'wladyslaw-bienkowski' },
    { slug: 'employment-law-update-remote-work', category: 'Employment Law', date: 'Oct 10, 2024', imageId: 'blog-employment-law', author: 'natalia-tymoshenko' },
    { slug: 'understanding-gdpr-in-poland', category: 'Corporate Law', date: 'Sep 05, 2024', imageId: 'blog-news', author: 'agata-jeszczyna' },
    { slug: 'real-estate-investment-trends-warsaw', category: 'Real Estate', date: 'Aug 19, 2024', imageId: 'blog-real-estate', author: 'wladyslaw-bienkowski' },
    { slug: 'cross-border-litigation-challenges', category: 'Litigation & Arbitration', date: 'Jul 30, 2024', imageId: 'blog-litigation', author: 'natalia-tymoshenko' }
]

const team = [
  { id: 'wladyslaw-bienkowski', name: 'Władysław Bieńkowski', imageId: 'team-headshot-wladyslaw' },
  { id: 'agata-jeszczyna', name: 'Agata Jeszczyna', imageId: 'team-headshot-agata' },
  { id: 'natalia-tymoshenko', name: 'Natalia Tymoshenko', imageId: 'team-headshot-natalia' },
]


export async function generateStaticParams({ params: { lang } }: { params: { lang: Locale }}) {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: { params: { slug: string, lang: Locale } }): Promise<Metadata> {
  const dictionary = await getDictionary(params.lang);
  const post = blogPosts.find((p) => p.slug === params.slug);
  const title = post ? dictionary.blog[post.slug].title : 'Blog Post';

  return {
    title: `${title} | WBW Legal Blog`,
    description: post ? dictionary.blog[post.slug].excerpt : 'Read our latest insights on Polish and international law.',
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string, lang: Locale } }) {
  const dictionary = await getDictionary(params.lang)
  const post = blogPosts.find(p => p.slug === params.slug);
  
  if (!post) {
    return <div>Post not found</div>;
  }

  const postDetails = dictionary.blog[post.slug];
  const postImage = PlaceHolderImages.find(p => p.id === post.imageId);
  const author = team.find(t => t.id === post.author);
  const authorImage = author ? PlaceHolderImages.find(p => p.id === author.imageId) : null;


  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
        <article>
            <div className="mb-8">
                <Link href={`/${params.lang}/blog`} className="flex items-center text-accent hover:underline">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    {dictionary.blog_post.back_to_blog}
                </Link>
            </div>
            
            <header className="mb-12 text-center">
                 <Badge variant="secondary" className="mb-4">{post.category}</Badge>
                <h1 className="font-headline text-4xl font-bold tracking-tight text-primary dark:text-white sm:text-5xl">
                    {postDetails.title}
                </h1>
                <p className="mt-4 text-lg text-muted-foreground">
                    {postDetails.excerpt}
                </p>
                <div className="mt-6 flex items-center justify-center gap-4">
                    {author && authorImage && (
                        <Avatar className="h-12 w-12">
                            <AvatarImage src={authorImage.imageUrl} alt={author.name} data-ai-hint={authorImage.imageHint} />
                            <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    )}
                    <div>
                        <p className="font-semibold">{author?.name}</p>
                        <time dateTime={post.date} className="text-sm text-muted-foreground">{post.date}</time>
                    </div>
                </div>
            </header>

            {postImage && (
                <div className="relative h-96 w-full mb-12">
                    <Image
                        src={postImage.imageUrl}
                        alt={postDetails.title}
                        fill
                        className="object-cover rounded-lg"
                        data-ai-hint={postImage.imageHint}
                        priority
                    />
                </div>
            )}

            <div className="prose prose-lg dark:prose-invert max-w-none mx-auto">
                <p>{postDetails.content.p1}</p>
                <p>{postDetails.content.p2}</p>
                <h3>{postDetails.content.h3_1}</h3>
                <p>{postDetails.content.p3}</p>
                <ul>
                    <li>{postDetails.content.li1}</li>
                    <li>{postDetails.content.li2}</li>
                </ul>
                <p>{postDetails.content.p4}</p>
                 <blockquote>{postDetails.content.quote}</blockquote>
                <p>{postDetails.content.p5}</p>
            </div>
        </article>
    </div>
  )
}
