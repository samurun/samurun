'use client';

import { usePathname } from 'next/navigation';

/** The URL that missed, for the 404 page's terminal line. */
export default function RequestedPath() {
  const pathname = usePathname();
  return <span className='break-all text-foreground'>{pathname}</span>;
}
