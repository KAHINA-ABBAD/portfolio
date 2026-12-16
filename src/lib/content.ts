/**
 * Couche d'accès au contenu.
 *
 * Les composants ne lisent jamais les fichiers de données directement :
 * ils passent par ces fonctions asynchrones. Pour brancher MongoDB plus tard,
 * il suffira de remplacer l'implémentation (appel à l'API ou au service)
 * sans toucher aux pages.
 */
import { education } from "@/data/education";
import { experiences } from "@/data/experiences";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type {
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from "@/data/types";

export async function getProfile(): Promise<Profile> {
  return profile;
}

export async function getExperiences(): Promise<Experience[]> {
  return experiences;
}

export async function getEducation(): Promise<Education[]> {
  return education;
}

export async function getSkillCategories(): Promise<SkillCategory[]> {
  return skillCategories;
}

export async function getProjects(): Promise<Project[]> {
  return projects;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  return projects.find((project) => project.slug === slug) ?? null;
}
