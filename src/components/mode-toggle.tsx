'use client';

import { useSyncExternalStore } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';

import { Button } from './ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

// Theme reveal: the new theme grows as a circle from the click point.
// Full-surface reveal, so it takes the panel-open tokens: 400ms
// (--duration-slow) on --ease-smooth-out.
const REVEAL_MS = 400;
const REVEAL_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

function toggleTheme(
  setTheme: (theme: string) => void,
  theme: string,
  event?: React.MouseEvent,
) {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  if (!document.startViewTransition || reduceMotion) {
    setTheme(theme);
    return;
  }

  const x = event?.clientX ?? window.innerWidth / 2;
  const y = event?.clientY ?? window.innerHeight / 2;
  // Far enough to cover the corner furthest from the click.
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const root = document.documentElement;
  root.classList.add('theme-transition');

  // flushSync so next-themes has swapped the class before the new
  // snapshot is taken.
  const transition = document.startViewTransition(() => {
    flushSync(() => setTheme(theme));
  });

  transition.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${radius}px at ${x}px ${y}px)`,
        ],
      },
      {
        duration: REVEAL_MS,
        easing: REVEAL_EASE,
        pseudoElement: '::view-transition-new(root)',
      },
    );
  });

  transition.finished.finally(() => {
    root.classList.remove('theme-transition');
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
