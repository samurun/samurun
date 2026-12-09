import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/**
 * Trailing chevron for the transitions.dev "Learn more hover": put `t-learn`
 * on the link or button that contains it. On hover the chevron slides right
 * and its arms spread apart (pure CSS, see globals.css).
 */
export function LearnChevron({ className, ...props }: ComponentProps<'span'>) {
  return (
    <span
      aria-hidden='true'
      className={cn('t-learn-chevron', className)}
      {...props}
    >
      <svg
        viewBox='0 0 16 16'
        fill='none'
        stroke='currentColor'
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='size-4'
      >
        <path className='t-learn-arm t-learn-arm-top' d='M6 4L10 8' />
        <path className='t-learn-arm t-learn-arm-bot' d='M10 8L6 12' />
      </svg>
    </span>
  );
}
