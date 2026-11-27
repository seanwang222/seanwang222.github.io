import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>['data'];

export async function getProjects(): Promise<Project[]> {
  const all = await getCollection('projects');
  return all.map((entry) => entry.data).sort((a, b) => a.order - b.order);
}
