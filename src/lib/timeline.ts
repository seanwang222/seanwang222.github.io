import { getCollection, type CollectionEntry } from 'astro:content';

export type TimelineKind = 'milestone' | 'project' | 'writing' | 'fix';
export type TimelineEvent = CollectionEntry<'timeline'>['data'];

export const TIMELINE_KINDS: TimelineKind[] = ['milestone', 'project', 'writing', 'fix'];

export const kindColors: Record<TimelineKind, string> = {
  milestone: 'var(--brass)',
  project: 'var(--jade)',
  writing: 'var(--sky)',
  fix: 'var(--rose)',
};

export const KIND_LABEL_KEYS: Record<TimelineKind, string> = {
  milestone: 'kindMilestone',
  project: 'kindProject',
  writing: 'kindWriting',
  fix: 'kindFix',
};

export function buildKindMeta(labels: Record<string, string>) {
  return Object.fromEntries(
    TIMELINE_KINDS.map((kind) => [
      kind,
      { label: labels[KIND_LABEL_KEYS[kind]], color: kindColors[kind] },
    ])
  ) as Record<TimelineKind, { label: string; color: string }>;
}

export async function getTimeline(): Promise<TimelineEvent[]> {
  const all = await getCollection('timeline');
  return all
    .map((entry) => entry.data)
    .sort((a, b) => b.date.localeCompare(a.date) || a.order - b.order);
}

export function groupByYear(events: TimelineEvent[]) {
  const groups = new Map<string, TimelineEvent[]>();
  for (const event of events) {
    const year = event.date.slice(0, 4);
    if (!groups.has(year)) groups.set(year, []);
    groups.get(year)!.push(event);
  }
  return [...groups.entries()].map(([year, items]) => ({ year, items }));
}
