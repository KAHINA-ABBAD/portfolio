/**
 * Types du domaine. Ils reprennent les futurs modèles MongoDB
 * (Profile, Project, Experience, Education, Skill) afin que le passage
 * des fichiers statiques à la base de données ne change pas les composants.
 */

export type SocialPlatform = "github" | "linkedin" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  /** null tant que l'information n'est pas renseignée */
  url: string | null;
}

export interface Profile {
  firstName: string;
  lastName: string;
  headline: string;
  location: string;
  highlight: string;
  summary: string[];
  languages: string[];
  interests: string[];
  contact: {
    email: string;
  };
  socials: SocialLink[];
  /** Lien vers le CV en PDF : null tant qu'aucune version publiable n'est fournie */
  cvUrl: string | null;
}

export interface Experience {
  id: string;
  title: string;
  company: string;
  location: string;
  durationLabel: string;
  achievements: string[];
}

export type EducationStatus = "en-cours" | "obtenu";

export interface Education {
  id: string;
  level: string;
  title: string;
  school: string;
  location: string | null;
  durationLabel: string;
  status: EducationStatus;
}

export type SkillLevel = 1 | 2 | 3 | 4 | 5;

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: Skill[];
}

export type ProjectContext = "professionnel" | "academique";

export interface Project {
  slug: string;
  title: string;
  organization: string;
  location: string | null;
  context: ProjectContext;
  summary: string;
  objective: string;
  audience: string | null;
  duration: string | null;
  missions: string[];
  results: string[];
  lessons: string;
  stack: string[];
  /** Liens externes (dépôt, démo) : null tant qu'ils ne sont pas fournis */
  repositoryUrl: string | null;
  demoUrl: string | null;
}
