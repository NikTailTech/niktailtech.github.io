export type Locale = "en" | "it";

/** UI labels only. Profile, experience and project content lives in src/data/cv.ts. */
export type Dictionary = {
  meta: {
    skipToContent: string;
  };
  nav: {
    glance: string;
    about: string;
    experience: string;
    skills: string;
    certifications: string;
    projects: string;
    contact: string;
    primary: string;
    footer: string;
    mobile: string;
    openMenu: string;
    closeMenu: string;
  };
  language: {
    /** Link to the other language, written in that language */
    switchLabel: string;
    switchShort: string;
  };
  theme: {
    light: string;
    dark: string;
    system: string;
    switch: string;
  };
  hero: {
    downloadCv: string;
    viewProjects: string;
    contact: string;
    basedIn: string;
  };
  glance: {
    title: string;
  };
  about: {
    eyebrow: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    description: string;
    present: string;
    technologies: string;
  };
  education: {
    eyebrow: string;
    title: string;
    educationHeading: string;
    languagesHeading: string;
  };
  certifications: {
    eyebrow: string;
    title: string;
    description: string;
    credential: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    visitSite: string;
    repository: string;
    ciStatus: string;
    problem: string;
    approach: string;
    result: string;
    architecture: string;
    decisions: string;
    dataModel: string;
    diagram: string;
    improvements: string;
    stack: string;
  };
  contact: {
    eyebrow: string;
    reachOut: string;
    emailMe: string;
    downloadCv: string;
    copyEmail: string;
    copied: string;
  };
  notFound: {
    title: string;
    body: string;
    back: string;
  };
  footer: {
    navigate: string;
    followMe: string;
    rights: string;
    backToTop: string;
  };
};
