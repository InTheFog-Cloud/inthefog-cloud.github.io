import rawProjects from './projects.json';
export type Project = {name: string; summary: string; platformTags: string[]; maturity: string; projectUrl: string; documentationUrl: string; sourceUrl?: string; featured?: boolean};
export const projects: Project[] = rawProjects;
export const platforms = ['Hyper-V', 'Azure Local', 'Azure Arc', 'Hybrid operations'];
export const maturities = ['Released', 'Active', 'Preview', 'In the lab'].filter(m => projects.some(p => p.maturity === m));
export const byName = (name: string): Project | undefined => projects.find(p => p.name === name);