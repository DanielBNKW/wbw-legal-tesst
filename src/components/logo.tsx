import Link from 'next/link';

export function Logo({ lang }: { lang: string }) {
  return (
    <Link href={`/${lang}`} className="text-2xl font-bold font-headline text-primary dark:text-primary-foreground">
      WBW
    </Link>
  );
}
