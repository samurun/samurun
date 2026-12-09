import Link from 'next/link';

import { buttonVariants } from './ui/button';
import { LearnChevron } from './learn-chevron';
import ProjectCard from './project-card';
import RevealOnView from './reveal-on-view';

import { siteConfig } from '@/config/siteConfig';
import { getGithubProjects } from '@/lib/github';
import { cn } from '@/lib/utils';

export default async function LatestProjects() {
  const latest = (await getGithubProjects()).slice(0, 6);

  return (
    <section id='projects' className='scroll-mt-14 border-b border-border/50'>
      <div className='container py-20'>
        <div className='mb-10 flex flex-wrap items-end justify-between gap-4'>
          <RevealOnView>
            <p className='t-stagger-line t-stagger-line--1 text-sm text-muted-foreground'>
              Projects
            </p>
            <h2 className='t-stagger-line t-stagger-line--2 mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl'>
              Things I&apos;ve built
            </h2>
          </RevealOnView>
          <Link
            href={siteConfig.links.github}
            target='_blank'
            rel='noopener noreferrer'
            className={cn(
              buttonVariants({ variant: 'link' }),
              't-learn gap-1 text-sm text-muted-foreground',
            )}
          >
            All Projects <LearnChevron />
          </Link>
        </div>
        {latest.length > 0 ? (
          <RevealOnView className='grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {latest.map((project, i) => (
              // Wrapper carries the stagger class: .t-stagger-line sets
              // display/transition and would override the card's utilities.
              <div
                key={project.slug}
                className={`t-stagger-line t-stagger-line--${i + 1}`}
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </RevealOnView>
        ) : (
          <p className='rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground'>
            Projects couldn&apos;t be loaded right now.{' '}
            <a
              href={siteConfig.links.github}
              target='_blank'
              rel='noopener noreferrer'
              className='text-foreground underline underline-offset-4'
            >
              See them on GitHub
            </a>
            .
          </p>
        )}
      </div>
    </section>
  );
}
