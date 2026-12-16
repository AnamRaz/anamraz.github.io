/**
 * EDITABLE CONTENT
 * Update personal details, links, projects, skills, and case studies here.
 * Keep only approved, public links in this file.
 */

export const site = {
  name: 'Rawnaz Anam',
  role: 'Senior Full Stack Software Engineer | .NET · Angular · Azure',
  employmentTitle: 'Senior Software Developer',
  employer: 'Columbus McKinnon (CMCO) / Harrington Hoists',
  positioning:
    'Senior full stack engineer building enterprise .NET applications, Oracle JD Edwards integrations, and SaaS products.',
  title: 'Rawnaz Anam | Senior Full Stack Software Engineer',
  description:
    'Senior full stack engineer building enterprise .NET applications since 2021 and building for the web since 2015. C#/.NET, Angular, Blazor, Azure, and Oracle JD Edwards integrations. Founder of ATARVI, a restaurant operations SaaS live on Azure.',
  url: 'https://anamraz.github.io',
  links: {
    github: 'https://github.com/AnamRaz',
    linkedin: 'https://www.linkedin.com/in/rawnazanam/',
    atarvi: 'https://atarvi.com',
    resume: '/resume.pdf',
  },
} as const;

export const navigation = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Case study', href: '#case-study' },
  { label: 'Skills', href: '#expertise' },
  { label: 'Contact', href: '#contact' },
] as const;

/** Headline outcomes, taken from the résumé. Keep figures in step with it. */
export const impactAreas = [
  {
    metric: '~400',
    title: 'Daily users',
    text: 'People in manufacturing who use the internal application I built end to end, now modernized into a progressive web app.',
  },
  {
    metric: '~10 h/wk',
    title: 'Saved per user',
    text: 'For about 180 users, after JD Edwards APIs and automations replaced paper-based workflows.',
  },
  {
    metric: '6 months',
    title: 'Commit to production',
    text: 'For ATARVI, my restaurant operations SaaS: about 700 commits and 187 merged pull requests, now live on Azure.',
  },
] as const;

export type Project = {
  title: string;
  eyebrow: string;
  summary: string;
  contributions: readonly string[];
  technologies: readonly string[];
  status?: string;
  href?: string;
  linkLabel?: string;
  note?: string;
};

export const projects: readonly Project[] = [
  {
    title: 'ATARVI',
    eyebrow: 'Founder & Software Engineer · Jun 2026–Present',
    summary:
      'A multi-tenant restaurant operations SaaS I designed and built, covering inventory, recipes, OCR-assisted receipt review, scheduling, and multi-location reporting. Live on Azure since December 2026.',
    contributions: [
      'Took it from first commit to production in six months, across about 700 commits and 187 merged pull requests',
      'GitHub Actions builds, 30 database migrations, and staged Azure deployment slots',
      'Own product direction, workflow design, and acceptance testing, and prepare onboarding for the first pilot customer',
    ],
    technologies: ['.NET 10', 'Blazor', 'EF Core', 'Azure SQL', 'Azure App Service', 'GitHub Actions', 'Multi-tenant SaaS'],
    status: 'Live on Azure',
    href: 'https://atarvi.com',
    linkLabel: 'Visit atarvi.com',
  },
  {
    title: 'Manufacturing Application, Desktop to Web',
    eyebrow: 'Columbus McKinnon · Full stack',
    summary:
      'An internal manufacturing application I built end to end and later modernized into an Angular progressive web app, so it runs without a desktop install. About 400 people use it.',
    contributions: [
      'Electron and TypeScript front end backed by C#/.NET APIs',
      'Angular PWA with a small Windows utility for local printing and file workflows',
      'Requirements gathered directly from end users, carried from use-case, UX, and data design through testing',
    ],
    technologies: ['C#', '.NET', 'TypeScript', 'Angular', 'Electron', 'PWA', 'REST APIs'],
  },
  {
    title: 'JD Edwards Integration & Automation',
    eyebrow: 'Columbus McKinnon · ERP integration',
    summary:
      'REST APIs and automations that connect internal applications to Oracle JD Edwards EnterpriseOne and replace paper-based workflows.',
    contributions: [
      'Saves about 10 hours a week for each of about 180 users',
      'Built on JDE Orchestrator, Oracle data, and .NET services',
      'Owned through production support for the teams that rely on it daily',
    ],
    technologies: ['C#', '.NET', 'JDE EnterpriseOne', 'JDE Orchestrator', 'Oracle Database', 'REST APIs'],
  },
  {
    title: 'Warranty Claims Platform',
    eyebrow: 'Columbus McKinnon · Customer facing',
    summary:
      'A customer-facing warranty claims platform and an internal web portal, built with C#/.NET, EF Core, Oracle, and SQL Server.',
    contributions: [
      '418 claims processed in its first 18 months',
      'Data design and integration across Oracle and SQL Server',
      'Delivered full stack, from requirements through release and support',
    ],
    technologies: ['C#', 'ASP.NET MVC', 'EF Core', 'SQL Server', 'Oracle Database'],
  },
];

export const skillGroups = [
  { title: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'SQL'] },
  { title: 'Frameworks', items: ['.NET 10', 'ASP.NET Core', 'ASP.NET MVC', 'EF Core', 'Blazor', 'Angular', 'Electron', 'PWA'] },
  { title: 'Databases & ERP', items: ['SQL Server', 'Oracle Database', 'JD Edwards EnterpriseOne', 'JDE Orchestrator'] },
  { title: 'Cloud & DevOps', items: ['Azure App Service', 'Azure SQL', 'Blob Storage', 'Key Vault', 'Application Insights', 'GitHub Actions', 'CI/CD'] },
  { title: 'Practices', items: ['REST APIs', 'OpenAPI/Swagger', 'Authentication & authorization', 'Multi-tenant SaaS', 'Background processing', 'Code review', 'Mentoring', 'Technical interviewing'] },
] as const;

export type CaseStudy = {
  title: string;
  intro: string;
  sections: readonly { label: string; content: string; items?: readonly string[] }[];
};

export const caseStudy: CaseStudy = {
  title: 'Replacing Paper Workflows with JD Edwards Automation',
  intro:
    'How I approach ERP integration work. Internal system names and architecture details are left out on purpose.',
  sections: [
    {
      label: 'Problem',
      content:
        'Everyday operational steps ran on paper and manual entry into Oracle JD Edwards, which cost people time and made results harder to keep consistent.',
    },
    {
      label: 'Constraints',
      content:
        'JD Edwards stays the system of record, and these workflows support daily manufacturing, so every change ships alongside ongoing production support.',
    },
    {
      label: 'Approach',
      content:
        'Gather requirements directly from the people doing the work, then build REST APIs and JDE Orchestrator automations behind the applications they already use.',
    },
    {
      label: 'Engineering practices',
      content: 'I lead a team of two developers through this work, with every change going through review and testing.',
      items: ['Architecture and code reviews', 'Testing', 'Production support'],
    },
    {
      label: 'Outcome',
      content: 'About 10 hours a week saved for each of about 180 users, with paper steps replaced by automated ones.',
    },
  ],
};
