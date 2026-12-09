'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const sections = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'hiking', label: 'Hiking' },
  { id: 'contact', label: 'Contact' },
] as const;

type SectionId = (typeof sections)[number]['id'];

/**
 * The section crossing a line 40% down the viewport; the last one at the
 * bottom. Off the home page, `fallback` (the page's own section) is active.
 */
function currentSection(fallback: SectionId | null): SectionId | null {
  const atBottom =
    window.innerHeight + window.scrollY >=
    document.documentElement.scrollHeight - 2;
  if (atBottom) return sections[sections.length - 1].id;

  const line = window.innerHeight * 0.4;
  for (const { id } of sections) {
    const rect = document.getElementById(id)?.getBoundingClientRect();
    if (rect && rect.top <= line && rect.bottom > line) return id;
  }
  return fallback;
}

/**
 * Header section links with the transitions.dev "Tabs sliding" pill, driven
 * by a scroll spy instead of clicks. Over the hero no section is active and
 * the pill fades out.
 */
export default function SectionNav() {
  const [active, setActive] = useState<SectionId | null>(null);
  // /hiking is the full version of the Hiking section.
  const pageSection: SectionId | null =
    usePathname() === '/hiking' ? 'hiking' : null;
  const barRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const shownRef = useRef(false);

  // Scroll spy, throttled to one read per frame.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setActive(currentSection(pageSection));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [pageSection]);

  // Pill position: the reference's moveTo, written imperatively.
  useEffect(() => {
    const bar = barRef.current;
    const pill = pillRef.current;
    if (!bar || !pill) return;

    const moveTo = (animate: boolean) => {
      const tab = active
        ? bar.querySelector<HTMLElement>(`[data-section="${active}"]`)
        : null;
      if (!tab) {
        pill.setAttribute('data-hidden', '');
        shownRef.current = false;
        return;
      }
      // Reappearing after the hero: snap into place, then fade in.
      const snap = !animate || !shownRef.current;
      if (snap) {
        pill.style.transition = 'none';
        pill.style.transform = `translateX(${tab.offsetLeft}px)`;
        pill.style.width = `${tab.offsetWidth}px`;
        void pill.offsetWidth;
        pill.style.transition = '';
      } else {
        pill.style.transform = `translateX(${tab.offsetLeft}px)`;
        pill.style.width = `${tab.offsetWidth}px`;
      }
      pill.removeAttribute('data-hidden');
      shownRef.current = true;
    };

    moveTo(true);
    const onResize = () => moveTo(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [active]);

  return (
    <nav aria-label='Sections'>
      <div ref={barRef} className='t-tabs t-tabs--spy'>
        <span
          ref={pillRef}
          className='t-tabs-pill'
          aria-hidden='true'
          data-hidden=''
        />
        {sections.map(({ id, label }) => (
          <a
            key={id}
            href={`/#${id}`}
            data-section={id}
            aria-current={active === id ? 'location' : undefined}
            className='t-tab text-sm'
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
