export interface CtaButton {
  label: string;
  href: string;
  primary: boolean;
}

export interface HeroData {
  name: string;
  tagline: string;
  intro: string;
  description: string;
  ctaButtons: CtaButton[];
}

export interface EducationItem {
  institution: string;
  program: string;
  status: string;
}

export interface Project {
  number: string;
  title: string;
  description: string;
  linkText: string;
  linkHref: string;
}

export interface SocialLink {
  label: string;
  href: string;
}
