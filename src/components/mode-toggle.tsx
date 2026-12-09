'use client';

import { useSyncExternalStore } from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

function toggleTheme(
  setTheme: (theme: string) => void,
  theme: string,
  event?: React.MouseEvent,
) {
  const x = event?.clientX ?? window.innerWidth / 2;
  const y = event?.clientY ?? window.innerHeight / 2;

  document.documentElement.style.setProperty('--tx', `${x}px`);
  document.documentElement.style.setProperty('--ty', `${y}px`);

  if (!document.startViewTransition) {
    setTheme(theme);
    return;
  }

  document.documentElement.classList.add('theme-transition');

  const transition = document.startViewTransition(() => {
    setTheme(theme);
  });

  transition.finished.then(() => {
    document.documentElement.classList.remove('theme-transition');
  });
}

const subscribeNoop = () => () => {};

export default function ModeToggle() {
  const { setTheme, resolvedTheme } = useTheme();
  // The theme is unknown during SSR; until hydration the .dark fallback in
  // globals.css picks the icon, then data-state takes over and animates.
  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  const iconState = hydrated
    ? resolvedTheme === 'dark'
      ? 'b'
      : 'a'
    : undefined;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant='outline' size='icon'>
          {/* transitions.dev icon swap: a = sun (light), b = moon (dark) */}
          <span
            aria-hidden='true'
            className='t-icon-swap'
            data-state={iconState}
          >
            <span className='t-icon grid place-items-center' data-icon='a'>
              <Sun className='h-[1.2rem] w-[1.2rem]' />
            </span>
            <span className='t-icon grid place-items-center' data-icon='b'>
              <Moon className='h-[1.2rem] w-[1.2rem]' />
            </span>
          </span>
          <span className='sr-only'>Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={(e) => toggleTheme(setTheme, 'light', e)}>
          Light
        </DropdownMenuItem>
        <DropdownMenuItem onClick={(e) => toggleTheme(setTheme, 'dark', e)}>
          Dark
        </DropdownMenuItem>
        <DropdownMenuItem onClick={(e) => toggleTheme(setTheme, 'system', e)}>
          System
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
