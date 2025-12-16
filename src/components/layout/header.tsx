import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Briefcase, ChevronDown } from 'lucide-react';
import { LanguageSwitcher } from './language-switcher';
import { Logo } from '../logo';
import { type Dictionary } from '@/i18n/get-dictionary';
import { type Locale } from '@/i18n';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


type NavLink = {
  href: string;
  label: string;
  isDropdown?: boolean;
  sublinks?: NavLink[];
};

const serviceKeys = [
  'corporate_law',
  'litigation_arbitration',
  'real_estate',
  'employment_law',
  'ma',
  'tax_advisory',
  'immigration_law',
  'contract_law',
];

export function Header({ lang, dictionary }: { lang: Locale; dictionary: Dictionary }) {
  const { navigation, services: servicesDict } = dictionary;
  const navLinks: NavLink[] = [
    { href: `/${lang}`, label: navigation.home },
    { href: `/${lang}/o-nas`, label: navigation.about },
    { 
      href: `/${lang}/uslugi`, 
      label: navigation.services, 
      isDropdown: true, 
      sublinks: serviceKeys.map(key => ({
        href: `/${lang}/uslugi/${key}`,
        label: servicesDict[key].title,
      }))
    },
    { href: `/${lang}/zespol`, label: navigation.team },
    { href: `/${lang}/blog`, label: navigation.blog },
    { href: `/${lang}/kontakt`, label: navigation.contact },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-20 items-center justify-between">
        {/* Left side: Logo & Mobile Menu Trigger */}
        <div className="flex items-center">
            <div className="md:hidden mr-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">Open Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="pr-0">
                  <div className="flex h-full flex-col p-6">
                  <Logo lang={lang} />
                    <nav className="mt-8 flex flex-col space-y-4">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="text-lg font-medium transition-colors hover:text-accent"
                        >
                          {link.label}
                        </Link>
                      ))}
                    </nav>
                    <Button asChild className="mt-auto" size="lg">
                      <Link href={`/${lang}/kontakt`}>
                        <Briefcase className="mr-2 h-5 w-5" />
                        {navigation.consultation}
                      </Link>
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
          </div>
          <div className="hidden md:flex">
            <Logo lang={lang} />
          </div>
        </div>

        {/* Center: Desktop Navigation */}
        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
             link.isDropdown && link.sublinks ? (
                <DropdownMenu key={link.href}>
                  <DropdownMenuTrigger asChild>
                    <Link
                      href={link.href}
                      className="flex items-center transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ChevronDown className="relative top-[1px] ml-1 h-3 w-3" />
                    </Link>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    {link.sublinks.map(sublink => (
                       <DropdownMenuItem key={sublink.href} asChild>
                        <Link href={sublink.href}>{sublink.label}</Link>
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="transition-colors hover:text-accent"
                >
                  {link.label}
                </Link>
              )
          ))}
        </nav>
        
        {/* Center: Mobile Logo */}
        <div className="md:hidden">
            <Logo lang={lang} />
        </div>

        {/* Right side: Language Switcher and Consultation Button */}
        <div className="flex items-center space-x-2">
            <LanguageSwitcher />
            <Button asChild className="hidden md:inline-flex" variant="default" style={{backgroundColor: "hsl(var(--accent))", color: "hsl(var(--accent-foreground))"}}>
              <Link href={`/${lang}/kontakt`}>
                {navigation.consultation}
              </Link>
            </Button>
        </div>
      </div>
    </header>
  );
}
