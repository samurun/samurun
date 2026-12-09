import { DownloadIcon, MailIcon } from 'lucide-react';

import RevealOnView from './reveal-on-view';
import SpotifyPlayer from './spotify-player';
import { buttonVariants } from './ui/button';

import { resumeMeta } from '@/data/resume-meta';
import { cn } from '@/lib/utils';

// The portfolio link points back at this site, so the footer skips it.
const socialLinks = resumeMeta.links.filter(
  (link) => link.label !== 'Portfolio',
);

export default function Footer() {
  return (
    <footer id='contact' className='scroll-mt-14 bg-secondary/20'>
      <div className='container py-20'>
        <RevealOnView>
          <p className='t-stagger-line t-stagger-line--1 text-sm text-muted-foreground'>
            Contact
          </p>
          <h2 className='t-stagger-line t-stagger-line--2 mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl'>
            Let&apos;s work together
          </h2>
          <p className='t-stagger-line t-stagger-line--3 mt-4 max-w-xl text-muted-foreground'>
            Looking for a mid-to-senior frontend or full stack role. Based in
            Bangkok; email is the fastest way to reach me.
          </p>
          <div className='t-stagger-line t-stagger-line--4 mt-8'>
            <div className='flex flex-wrap gap-3'>
              <a
                href={`mailto:${resumeMeta.email}`}
                className={cn(
                  buttonVariants({ size: 'lg' }),
                  'gap-2 rounded-lg',
                )}
              >
                <MailIcon data-icon='inline-start' /> Email me
              </a>
              <a
                href='/api/resume'
                download
                className={cn(
                  buttonVariants({ variant: 'outline', size: 'lg' }),
                  'gap-2 rounded-lg',
                )}
              >
                <DownloadIcon data-icon='inline-start' /> Resume
              </a>
            </div>
          </div>
        </RevealOnView>

        <div className='mt-16 flex flex-col gap-6 border-t border-border/50 pt-8 md:flex-row md:items-center md:justify-between'>
          <div className='w-fit'>
            <SpotifyPlayer />
          </div>
          <div className='flex flex-col gap-2 md:items-end'>
            <ul className='-mx-2 flex items-center gap-1'>
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.url}
                    target='_blank'
                    rel='noopener noreferrer'
                    className='inline-flex min-h-11 items-center rounded-md px-2 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50'
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${resumeMeta.email}`}
                  className='inline-flex min-h-11 items-center rounded-md px-2 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50'
                >
                  Email
                </a>
              </li>
            </ul>
            <p className='text-xs text-muted-foreground'>
              © {new Date().getFullYear()} {resumeMeta.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
