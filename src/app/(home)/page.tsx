import type { Metadata } from 'next';
import React from 'react';

import AboutMe from '@/components/about-me';
import Hero from '@/components/hero';
import LatestProjects from '@/components/latest-projects';
import MyExperience from '@/components/my-experience';
import OffTheClock from '@/components/off-the-clock';
import { siteConfig } from '@/config/siteConfig';
import { resumeMeta } from '@/data/resume-meta';

// No `title` here: the home page uses the root layout's `title.default` (the
// site name) instead of rendering "Home | <site name>".
export const metadata: Metadata = {
  description: 'Personal site and portfolio highlights.',
};

// Structured data so search engines and AI agents can read who this is.
// Contact details stay in the resume PDF rather than the page markup.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: resumeMeta.name,
  alternateName: 'samurun',
  jobTitle: resumeMeta.title,
  description: siteConfig.description,
  url: siteConfig.url,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bangkok',
    addressCountry: 'TH',
  },
  sameAs: resumeMeta.links
    .filter((l) => l.label !== 'Portfolio')
    .map((l) => l.url),
  knowsAbout: resumeMeta.skills.flatMap((group) => group.items),
};

export default function Home() {
  return (
    <React.Fragment>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Hero />
      <AboutMe />
      <LatestProjects />
      <MyExperience />
      <OffTheClock />
    </React.Fragment>
  );
}
