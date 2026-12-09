import Link from 'next/link';
import { DownloadIcon } from 'lucide-react';
import { GitHubLogoIcon } from '@radix-ui/react-icons';

import HeroStatus from './hero-status';
import { LearnChevron } from './learn-chevron';
import { buttonVariants } from './ui/button';
import { siteConfig } from '@/config/siteConfig';
import { experiences } from '@/data/experiences';
import { experienceYears, resumeMeta } from '@/data/resume-meta';
import { getLatestPush } from '@/lib/github';
import { cn } from '@/lib/utils';

/** "Black Chip Solution Company Ltd." → "Black Chip Solution" */
function shortCompany(name: string) {
  return name.replace(/\s*(Company|Co\.?)\s*,?\s*Ltd\.?$/i, '').trim();
}

/** "Fadlan Jehteerokee" → "Fadlan J" */
const [firstName, lastName = ''] = resumeMeta.name.split(' ');
const displayName = lastName ? `${firstName} ${lastName[0]}` : firstName;

const current = experiences.find((e) => e.endDate === null);
const job = current
  ? `Now · ${current.position} @ ${shortCompany(current.company)}`
  : `${resumeMeta.title} · ${resumeMeta.location}`;

export default async function Hero() {
  const push = await getLatestPush();

  return (
    <section className='container'>
      <div className='flex min-h-[79svh] flex-col justify-center gap-8 pt-28 pb-20'>
        <div className='t-stagger is-shown flex flex-col gap-8'>
          <div className='t-stagger-line t-stagger-line--1'>
            <p className='flex w-fit items-center gap-2 rounded-full border border-border/50 bg-secondary/50 px-3.5 py-1 text-xs text-muted-foreground'>
              <span
                aria-hidden='true'
                className='size-1.5 rounded-full bg-success'
              />
              Available for work · {resumeMeta.location}
            </p>
          </div>

          <div>
            <h1 className='t-stagger-line t-stagger-line--2 text-balance text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl'>
              {displayName}
            </h1>
            <p className='t-stagger-line t-stagger-line--3 mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl'>
              Full-stack developer shipping production React &amp; Next.js
              apps, from Figma to end-to-end tests.
            </p>
          </div>

          <div className='t-stagger-line t-stagger-line--4'>
            <HeroStatus job={job} push={push} />
            <p className='mt-3 text-sm text-muted-foreground'>
              <span className='font-semibold text-foreground'>
                {experienceYears}+ years
              </span>{' '}
              · government · gaming · environmental
            </p>
          </div>

          <div className='t-stagger-line t-stagger-line--5'>
            <div className='flex flex-wrap items-center gap-3'>
              <Link
                href='#projects'
                className={cn(
                  buttonVariants({ variant: 'default', size: 'lg' }),
                  't-learn gap-2 rounded-lg',
                )}
              >
                View Projects <LearnChevron data-icon='inline-end' />
              </Link>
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
              <Link
                href={siteConfig.links.github}
                target='_blank'
                rel='noopener noreferrer'
                className={cn(
                  buttonVariants({ variant: 'ghost', size: 'lg' }),
                  'gap-2 rounded-lg',
                )}
              >
                <GitHubLogoIcon data-icon='inline-start' /> GitHub
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
