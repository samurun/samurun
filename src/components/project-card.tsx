import { GitHubLogoIcon } from '@radix-ui/react-icons';
import { ArrowUpRightIcon } from 'lucide-react';

import type { GithubProject } from '@/lib/github';

type ProjectCardProps = { project: GithubProject };

const updatedFormat = new Intl.DateTimeFormat('en', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * Text-first repo card. The title link is stretched over the whole card
 * (after:inset-0) so the card opens GitHub; the live demo link sits above
 * it (relative z-10) so it stays separately clickable.
 */
export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className='group relative flex h-full flex-col rounded-xl border border-border/50 bg-card p-5 transition-colors duration-200 hover:border-border focus-within:ring-2 focus-within:ring-ring/50'>
      <div className='flex items-start justify-between gap-3'>
        <h3 className='font-semibold tracking-tight'>
          <a
            href={project.url}
            target='_blank'
            rel='noopener noreferrer'
            className='outline-none after:absolute after:inset-0 after:rounded-xl'
          >
            {project.name}
            <span className='sr-only'> on GitHub</span>
          </a>
        </h3>
        <GitHubLogoIcon
          aria-hidden='true'
          className='size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground'
        />
      </div>

      <p className='mt-2 flex-1 line-clamp-3 text-sm leading-relaxed text-muted-foreground'>
        {project.description}
      </p>

      {project.tags.length > 0 && (
        <ul className='mt-4 flex flex-wrap gap-1.5'>
          {project.tags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className='rounded-md bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground'
            >
              {tag}
            </li>
          ))}
        </ul>
      )}

      <div className='mt-4 flex items-center justify-between gap-3 border-t border-border/50 pt-4 text-xs text-muted-foreground'>
        <span>Updated {updatedFormat.format(new Date(project.date))}</span>
        {project.homepage && (
          <a
            href={project.homepage}
            target='_blank'
            rel='noopener noreferrer'
            className='relative z-10 inline-flex items-center gap-1 rounded-sm font-medium text-foreground outline-none hover:underline underline-offset-4 focus-visible:ring-2 focus-visible:ring-ring/50'
          >
            Live demo
            <ArrowUpRightIcon aria-hidden='true' className='size-3.5' />
          </a>
        )}
      </div>
    </article>
  );
}
