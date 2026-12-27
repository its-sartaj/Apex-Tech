import projectsJson from './projects.json';
import { CaseStudy } from '../types';

export const CASE_STUDIES: CaseStudy[] = projectsJson as CaseStudy[];

export function getProjectBySlug(slug: string | undefined): CaseStudy | undefined {
  if (!slug) return undefined;
  return CASE_STUDIES.find((project) => project.slug === slug);
}

export function getProjectsBySlugs(slugs: string[]): CaseStudy[] {
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is CaseStudy => Boolean(item));
}
