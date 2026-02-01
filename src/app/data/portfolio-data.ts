import type {
  HeroData,
  EducationItem,
  Project,
  SocialLink,
} from '../models/portfolio-data';

export const heroData: HeroData = {
  name: 'Khaled Cherif',
  tagline: 'Building reliable software.',
  intro: 'Software Engineer | Currently 23, based in Cairo',
  description:
    'I specialize in building reliable web applications. Currently focused on open-source development and mastering low-level concepts.',
  ctaButtons: [
    { label: 'View Work', href: '#projects', primary: true },
    { label: 'Contact', href: '#contact', primary: false },
  ],
};

export const aboutText =
  'I specialize in building reliable web applications. Currently focused on open-source development and mastering low-level concepts.';

export const educationItems: EducationItem[] = [
  {
    institution: 'Information Technology Institute (ITI)',
    program: 'Open Source Application Development',
    status: 'Current',
  },
  {
    institution: 'German University in Cairo',
    program: 'Major in Business Informatics',
    status: 'Graduated',
  },
];

export const projects: Project[] = [
  {
    number: '01',
    title: 'SkyTeamEgypt website',
    description: 'Advanced security & IT solutions company',
    linkText: 'Check Website',
    linkHref: '#',
  },
  {
    number: '02',
    title: 'UserInsight website',
    description: 'Complete feedback platform.',
    linkText: 'Check Website',
    linkHref: '#',
  },
  {
    number: '03',
    title: 'FeedingFrenzy game',
    description:
      'Developed feeding frenzy game using html css and javascript.',
    linkText: 'View Code',
    linkHref: '#',
  },
];

export const contactTagline = "Let's work together.";
export const contactDescription =
  'Open for opportunities and collaborations.';
export const contactEmail = 'khaledcherif89@gmail.com';

export const socialLinks: SocialLink[] = [
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
];

export const footerCopyright = '© 2026 Khaled Cherif';
export const footerTagline = 'Built by hand.';
