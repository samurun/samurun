import { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import RevealOnView from './reveal-on-view';
import { TypescriptIcon } from './icons/typescrip-icon';
import { ReactjsIcon } from './icons/reactjs-icon';
import { NextjsIcon } from './icons/nextjs-icon';
import { TailwindcssIcon } from './icons/tailwindcss-icon';
import { MuiIcon } from './icons/mui-icon';
import { PostgresqlIcon } from './icons/postgresql-icon';
import { NestjsIcon } from './icons/nestjs-icon';
import { DockerIcon } from './icons/docker-icon';
import { RedisIcon } from './icons/redis-icon';
import { RabbitMQIcon } from './icons/rabbit-mq-icon';
import { MinIOIcon } from './icons/minio-icon';
import { ElysiaIcon } from './icons/elysia-icon';
import { DrizzleIcon } from './icons/drizzle-icon';
import { PlaywrightIcon } from './icons/playwright-icon';
import { ClaudeIcon } from './icons/claude-icon';

// Kept in line with the resume summary and experience bullets
// (src/data/resume-meta.ts, src/data/experiences.ts).
const principles = [
  {
    title: 'Figma to production',
    body: 'I build component-based UIs straight from Figma designs and cover them with Playwright end-to-end tests.',
  },
  {
    title: 'Frontend first, full stack when needed',
    body: 'Schema-driven forms, data-heavy dashboards and maps on the frontend, with the APIs behind them in Elysia, NestJS and PostgreSQL.',
  },
  {
    title: 'AI agents with guardrails',
    body: 'I work with Claude Code every day. Business rules live in project context, and every change still goes through PR review.',
  },
  {
    title: 'Remote, cross-functional teams',
    body: 'I work with designers, backend engineers and product owners on government, gaming and environmental projects, and I care about clear communication and shipping on schedule.',
  },
] as const;

type TileData = {
  id: string;
  colSpan: number;
  logo?: ReactNode;
};

export default function AboutMe() {
  // Logos for the stack in src/data/resume-meta.ts; 8 columns per row on
  // sm+ (frontend & testing, backend & tooling, infra), empty tiles as texture.
  const tiles: TileData[] = [
    { id: 'typescript', colSpan: 1, logo: <TypescriptIcon /> },
    { id: 'nextjs', colSpan: 2, logo: <NextjsIcon /> },
    { id: 'reactjs', colSpan: 1, logo: <ReactjsIcon /> },
    { id: 'tailwindcss', colSpan: 2, logo: <TailwindcssIcon /> },
    { id: 'mui', colSpan: 1, logo: <MuiIcon /> },
    { id: 'playwright', colSpan: 1, logo: <PlaywrightIcon /> },
    { id: 'empty-0', colSpan: 1 },
    { id: 'elysia', colSpan: 2, logo: <ElysiaIcon /> },
    { id: 'nestjs', colSpan: 1, logo: <NestjsIcon /> },
    { id: 'drizzle', colSpan: 1, logo: <DrizzleIcon /> },
    { id: 'postgresql', colSpan: 1, logo: <PostgresqlIcon /> },
    { id: 'docker', colSpan: 1, logo: <DockerIcon /> },
    { id: 'claude', colSpan: 1, logo: <ClaudeIcon /> },
    { id: 'minio', colSpan: 2, logo: <MinIOIcon /> },
    { id: 'empty-1', colSpan: 1 },
    { id: 'rabbitmq', colSpan: 2, logo: <RabbitMQIcon /> },
    { id: 'empty-2', colSpan: 1 },
    { id: 'redis', colSpan: 1, logo: <RedisIcon /> },
    { id: 'empty-3', colSpan: 1 },
  ];

  return (
    <section id='about' className='container grid scroll-mt-14 grid-cols-1 gap-12 py-20 md:grid-cols-2 md:items-center'>
      <RevealOnView className='max-w-xl'>
        <p className='t-stagger-line t-stagger-line--1 text-sm text-muted-foreground'>
          About
        </p>
        <h2 className='t-stagger-line t-stagger-line--2 mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl'>
          How I work
        </h2>
        <dl className='mt-8 space-y-6'>
          {principles.map((item, i) => (
            <div
              key={item.title}
              className={`t-stagger-line t-stagger-line--${i + 3}`}
            >
              <dt className='font-semibold text-foreground'>{item.title}</dt>
              <dd className='mt-1 leading-relaxed text-muted-foreground'>
                {item.body}
              </dd>
            </div>
          ))}
        </dl>
      </RevealOnView>

      <div className='relative grid grid-cols-4 sm:grid-cols-8 gap-3'>
        {tiles.map((tile) => (
          <div
            key={tile.id}
            className={cn(
              'relative overflow-hidden flex h-auto items-center justify-center rounded-lg border w-full text-white p-2',
              tile.colSpan === 1 && 'aspect-square',
              tile.logo
                ? 'bg-card border-border/50 shadow-sm'
                : 'bg-secondary/30 border-border/20',
            )}
            style={{
              gridColumn: `span ${tile.colSpan || 1} / span ${tile.colSpan || 1}`,
            }}
          >
            {tile.logo && (
              <div className='size-full grid place-content-center text-foreground [&_svg]:h-6 [&_svg]:w-auto [&_svg]:max-w-full'>
                {tile.logo}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
