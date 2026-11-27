import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 雷达学习 = 教材的章节树。
 * chapter 是每章导读，section 是拆分后的分节笔记，code 是配套 MATLAB 代码解读。
 */
const radar = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './content/radar' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().default(''),
    summary: z.string(),
    part: z.string(),
    chapter: z.number().int(),
    chapterTitle: z.string(),
    chapterTitleEn: z.string(),
    section: z.string(),
    kind: z.enum(['chapter', 'section', 'code']),
    order: z.number(),
    tags: z.array(z.string()).default([]),
    source: z.string().optional(),
  }),
});

/** 站点身份、导航与页脚 */
const site = defineCollection({
  loader: glob({ pattern: 'site.md', base: './content' }),
  schema: z.object({
    name: z.string(),
    handle: z.string(),
    githubUser: z.string(),
    city: z.string(),
    role: z.string(),
    tagline: z.string(),
    intro: z.string(),
    email: z.string(),
    links: z.object({
      github: z.string().url(),
      email: z.string(),
    }),
    nav: z.array(
      z.object({
        href: z.string(),
        label: z.string(),
        en: z.string(),
      })
    ),
    resume: z
      .object({
        href: z.string(),
        label: z.string(),
        en: z.string(),
      })
      .optional(),
    labels: z.record(z.string(), z.string()).default({}),
    footer: z.object({
      siteLabel: z.string(),
      connectLabel: z.string(),
      github: z.string(),
      email: z.string(),
      builtWith: z.string(),
      hostedOn: z.string(),
    }),
  }),
});

const pageSection = z.object({
  index: z.string().optional(),
  title: z.string(),
  hint: z.string().optional(),
  linkLabel: z.string().optional(),
  linkHref: z.string().optional(),
});

const pageListItem = z.object({
  key: z.string().optional(),
  href: z.string().optional(),
  label: z.string().optional(),
  title: z.string().optional(),
  desc: z.string().optional(),
  meta: z.string().optional(),
  note: z.string().optional(),
  value: z.string().optional(),
  unit: z.string().optional(),
});

/** 页面级文案：labels/texts/sections/lists/closing 按页面取用 */
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/pages' }),
  schema: z.object({
    route: z.string(),
    name: z.string(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    eyebrow: z.string().optional(),
    heading: z.string().optional(),
    headingSecondary: z.string().optional(),
    lead: z.string().optional(),
    labels: z.record(z.string(), z.string()).default({}),
    texts: z.record(z.string(), z.string()).default({}),
    sections: z.record(z.string(), pageSection).default({}),
    lists: z.record(z.string(), z.array(pageListItem)).default({}),
    listTexts: z.record(z.string(), z.array(z.string())).default({}),
    closing: z
      .object({
        text: z.string(),
        linkLabel: z.string().optional(),
        linkHref: z.string().optional(),
        actionLabel: z.string().optional(),
      })
      .optional(),
  }),
});

/** 时间线：一条记录一个文件 */
const timeline = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/timeline' }),
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    title: z.string(),
    kind: z.enum(['milestone', 'project', 'writing', 'fix']),
    order: z.number().default(0),
    tags: z.array(z.string()).default([]),
    link: z.string().url().optional(),
    linkLabel: z.string().optional(),
    desc: z.string(),
  }),
});

/** 作品：一个项目一个文件 */
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/projects' }),
  schema: z.object({
    name: z.string(),
    zh: z.string(),
    tagline: z.string(),
    desc: z.string(),
    stack: z.array(z.string()).default([]),
    status: z.string(),
    period: z.string(),
    repo: z.string().url().optional(),
    featured: z.boolean().default(false),
    order: z.number().default(0),
    highlights: z
      .array(z.object({ title: z.string(), body: z.string() }))
      .default([]),
    metric: z.object({ label: z.string(), value: z.string() }).optional(),
  }),
});

export const collections = { radar, site, pages, timeline, projects };
