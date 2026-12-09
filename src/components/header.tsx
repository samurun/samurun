import { PercentIcon } from 'lucide-react';
import Link from 'next/link';

import NowPlaying from './music/now-playing';
import ModeToggle from './mode-toggle';
import SectionNav from './section-nav';

export default function Header() {
  return (
    <header className='sticky top-0 w-full z-50 bg-background/60 backdrop-blur-xl border-b border-border/50'>
      <div className='container grid h-14 grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]'>
        <Link
          href={'/'}
          aria-label='Home'
          className='size-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-secondary transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50'
        >
          <PercentIcon aria-hidden='true' className='size-4' />
        </Link>
        {/* Wrapper owns the breakpoint: .t-tabs sets display unlayered and
            would override a Tailwind `hidden` on the bar itself. */}
        <div className='hidden md:block'>
          <SectionNav />
        </div>
        <div className='flex items-center justify-end gap-3'>
          <NowPlaying />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
