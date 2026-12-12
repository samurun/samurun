import Link from 'next/link';
import { ArrowLeftIcon } from 'lucide-react';

import Footer from '@/components/footer';
import Header from '@/components/header';
import { LearnChevron } from '@/components/learn-chevron';
import RequestedPath from '@/components/requested-path';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const sections = [
  { href: '/#about', label: 'About' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#contact', label: 'Contact' },
];

// Lives outside the (home) group, so it renders the header/footer itself.
// Same layout and load-in reveal (.t-stagger.is-shown + @starting-style)
// as the hero.
export default function NotFound() {
  return (
    <>
      <Header />
      <main className='container'>
        <div className='flex min-h-[70svh] flex-col justify-center pt-20 pb-20'>
          <div className='t-stagger is-shown flex flex-col gap-8'>
            <div>
              <p className='t-stagger-line t-stagger-line--1 text-sm text-muted-foreground'>
                404
              </p>
              <h1 className='t-stagger-line t-stagger-line--2 mt-2 text-balance text-5xl font-extrabold tracking-tight sm:text-6xl'>
                Page not found
              </h1>
              <p className='t-stagger-line t-stagger-line--3 mt-5 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground'>
                This page doesn&apos;t exist, or it was removed when the site
                was trimmed down.
              </p>
            </div>

            <div className='t-stagger-line t-stagger-line--4'>
              {/* Inline flow, not flex, so a long path wraps as text. */}
              <p className='max-w-xl rounded-lg border border-border/60 bg-secondary/40 px-3.5 py-2 font-mono text-xs leading-relaxed text-muted-foreground sm:text-sm'>
                <span aria-hidden='true'>&gt; </span>
                GET <RequestedPath />
                <span aria-hidden='true'> · </span>
                <span className='text-destructive'>404 Not Found</span>
              </p>
            </div>

            <div className='t-stagger-line t-stagger-line--5'>
              <div className='flex flex-wrap items-center gap-3'>
                <Link
                  href='/'
                  className={cn(
                    buttonVariants({ size: 'lg' }),
                    'gap-2 rounded-lg',
                  )}
                >
                  <ArrowLeftIcon data-icon='inline-start' /> Back to home
                </Link>
                <Link
                  href='/#projects'
                  className={cn(
                    buttonVariants({ variant: 'outline', size: 'lg' }),
                    't-learn gap-2 rounded-lg',
                  )}
                >
                  View Projects <LearnChevron data-icon='inline-end' />
                </Link>
              </div>
              <nav
                aria-label='Sections'
                className='mt-4 flex flex-wrap items-center gap-x-1 text-sm text-muted-foreground'
              >
                <span className='mr-1'>Or jump to</span>
                {sections.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className='inline-flex min-h-11 items-center rounded-md px-1.5 text-foreground underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50'
                  >
                    {label}
                  </Link>
                ))}
              </nav>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
