import { experiences } from '@/data/experiences';
import { yearsOfExperience } from '@/lib/experience';

/** Years actually worked, shared by the hero and the resume PDF. */
export const experienceYears = yearsOfExperience(experiences);

export const resumeMeta = {
  name: 'Fadlan Jehteerokee',
  title: 'Full Stack Developer',
  location: 'Bangkok, Thailand',
  email: 'fadlan.jehteerokee@gmail.com',
  phone: '080-873-4357',
  links: [
    { label: 'Portfolio', url: 'https://samurun-xi.vercel.app' },
    { label: 'GitHub', url: 'https://github.com/samurun' },
    { label: 'LinkedIn', url: 'https://linkedin.com/in/fadlan-jehteerokee' },
  ],
  summary:
    `Full stack developer with ${experienceYears}+ years building production React and Next.js apps for government, gaming and environmental clients. Strongest on the frontend: schema-driven forms, data-heavy dashboards and maps, and component-based UIs built from Figma. Comfortable owning the backend side with Elysia, NestJS and PostgreSQL. Works with AI coding agents (Claude Code) every day, with business rules captured as project context and every change going through PR review. Looking for a mid-to-senior frontend or full stack role with ownership of architecture.`,
  skills: [
    {
      label: 'Frontend',
      items: [
        'React',
        'Next.js',
        'TypeScript',
        'Tailwind CSS',
        'shadcn/ui',
        'MUI',
        'TanStack Query',
        'React Hook Form',
        'Zod',
        'Formik',
        'Yup',
        'ECharts',
        'Recharts',
        'Leaflet.js',
      ],
    },
    {
      label: 'Backend',
      items: ['Node.js', 'NestJS', 'Elysia', 'Drizzle ORM', 'PostgreSQL', 'REST APIs'],
    },
    {
      label: 'Tooling',
      items: [
        'Docker',
        'MinIO',
        'RabbitMQ',
        'Redis',
        'Playwright',
        'Claude Code',
        'GitHub',
        'GitHub Actions',
        'CI/CD',
      ],
    },
  ],
  education: {
    degree: 'Bachelor of Science, Information and Communication Technology',
    school: 'Prince of Songkla University',
    period: '2015 – 2019',
  },
} as const;
