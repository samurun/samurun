import Image from 'next/image';

import RevealOnView from './reveal-on-view';

import { experiences, ExperienceType } from '@/data/experiences';
import { shortCompany } from '@/lib/experience';
import { calculateDuration } from '@/lib/utils';

/** "Black Chip Solution Co., Ltd." → "BC" */
function monogram(company: string) {
  return shortCompany(company)
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
}

function CompanyLogo({ item }: { item: ExperienceType }) {
  return (
    <div className='relative grid size-10 flex-none place-content-center overflow-hidden rounded-lg border border-border/50 bg-secondary'>
      {item.logo ? (
        <Image
          fill
          src={item.logo}
          alt=''
          className='object-contain p-1.5'
          sizes='40px'
        />
      ) : (
        <span
          aria-hidden='true'
          className='text-xs font-bold tracking-tight text-muted-foreground'
        >
          {monogram(item.company)}
        </span>
      )}
    </div>
  );
}

function ExperienceItem({ item }: { item: ExperienceType }) {
  const current = item.endDate === null;

  return (
    <li className='grid gap-4 border-t border-border/50 py-8 first:border-t-0 first:pt-0 md:grid-cols-[11rem_1fr] md:gap-10'>
      <div className='flex items-center gap-3 text-sm text-muted-foreground md:flex-col md:items-start md:gap-1 md:pt-2.5'>
        <span className='inline-flex items-center gap-2'>
          {current && (
            <span aria-hidden='true' className='relative flex size-2'>
              <span className='absolute inline-flex size-full animate-ping rounded-full bg-success opacity-60 motion-reduce:animate-none' />
              <span className='relative inline-flex size-2 rounded-full bg-success' />
            </span>
          )}
          <span>
            {item.startDate} — {current ? 'Present' : item.endDate}
          </span>
        </span>
        <span className='text-xs'>
          {calculateDuration(item.startDate, item.endDate)}
        </span>
      </div>

      <div className='min-w-0'>
        <div className='flex items-center gap-4'>
          <CompanyLogo item={item} />
          <div className='min-w-0'>
            <h3 className='font-semibold tracking-tight'>{item.position}</h3>
            <p className='text-sm text-muted-foreground'>
              {shortCompany(item.company)}
              <span className='text-muted-foreground/70'>
                {' · '}
                {item.type}
                {item.isRemote && ' · Remote'}
              </span>
            </p>
          </div>
        </div>
        <ul className='mt-4 max-w-2xl list-disc space-y-1.5 pl-4 marker:text-border'>
          {item.description.map((desc) => (
            <li
              key={desc}
              className='text-sm leading-relaxed text-muted-foreground'
            >
              {desc}
            </li>
          ))}
        </ul>
        <ul className='mt-4 flex flex-wrap gap-1.5'>
          {item.skills.map((skill) => (
            <li
              key={skill}
              className='rounded-md bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground'
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function MyExperience() {
  return (
    <section id='experience' className='scroll-mt-14 border-b border-border/50'>
      <div className='container py-20'>
        <div className='mb-12'>
          <RevealOnView>
            <p className='t-stagger-line t-stagger-line--1 text-sm text-muted-foreground'>
              Experience
            </p>
            <h2 className='t-stagger-line t-stagger-line--2 mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl'>
              Where I&apos;ve worked
            </h2>
          </RevealOnView>
        </div>
        <ol>
          {experiences.map((item) => (
            <ExperienceItem
              key={`${item.company}-${item.startDate}`}
              item={item}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
