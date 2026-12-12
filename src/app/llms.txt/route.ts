import { siteConfig } from '@/config/siteConfig';
import { experiences } from '@/data/experiences';
import { resumeMeta } from '@/data/resume-meta';
import { hikeTotals, nf } from '@/lib/hikes';

// Plain-text profile for LLMs and agents (https://llmstxt.org), built from
// the same data files as the page and the resume PDF so all three agree.
export const dynamic = 'force-static';

export function GET() {
  const roles = experiences
    .map(
      (e) =>
        `- **${e.position}**, ${e.company} (${e.startDate} – ${e.endDate ?? 'Present'}, ${e.type}${e.isRemote ? ', remote' : ''}): ${e.description.join(' ')}`,
    )
    .join('\n');

  const skills = resumeMeta.skills
    .map((group) => `- ${group.label}: ${group.items.join(', ')}`)
    .join('\n');

  const links = resumeMeta.links
    .map((l) => `- [${l.label}](${l.url})`)
    .join('\n');

  const body = `# ${resumeMeta.name} (samurun)

> ${resumeMeta.title} based in ${resumeMeta.location}. ${resumeMeta.summary}

- [Resume (PDF)](${siteConfig.url}/api/resume): full resume with contact details
- [Projects](${siteConfig.links.github}): public GitHub repositories

## Experience

${roles}

## Skills

${skills}

## Education

- ${resumeMeta.education.degree}, ${resumeMeta.education.school} (${resumeMeta.education.period})

## Outside work

Hiking, mostly multi-day trips across Thailand's national parks and mountains: ${nf.format(hikeTotals.trips)} trips, ${nf.format(hikeTotals.days)} days on the trail, ${nf.format(hikeTotals.km)} km and ${nf.format(hikeTotals.climbedM)} m climbed, highest point ${nf.format(hikeTotals.highestM)} m. Full log: ${siteConfig.url}/hiking

## Links

${links}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
}
