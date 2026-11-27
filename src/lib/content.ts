import { getEntry, type CollectionEntry } from 'astro:content';

export type SiteData = CollectionEntry<'site'>['data'];
export type PageData = CollectionEntry<'pages'>['data'];

let sitePromise: Promise<SiteData> | undefined;

async function loadSite(): Promise<SiteData> {
  const entry = await getEntry('site', 'site');
  if (!entry) throw new Error('[content] 找不到 content/site.md');
  return entry.data;
}

export function getSite(): Promise<SiteData> {
  sitePromise ??= loadSite();
  return sitePromise;
}

export async function getPage(id: string): Promise<PageData> {
  const entry = await getEntry('pages', id);
  if (!entry) throw new Error(`[content] 找不到 content/pages/${id}.md`);
  return entry.data;
}

export function textOf(page: PageData, key: string): string {
  const value = page.texts[key];
  if (value === undefined) {
    throw new Error(`[content] ${page.route} 缺少 texts.${key}`);
  }
  return value;
}

export function sectionOf(page: PageData, key: string) {
  const value = page.sections[key];
  if (value === undefined) {
    throw new Error(`[content] ${page.route} 缺少 sections.${key}`);
  }
  return value;
}

export function listOf(page: PageData, key: string) {
  const value = page.lists[key];
  if (value === undefined) {
    throw new Error(`[content] ${page.route} 缺少 lists.${key}`);
  }
  return value;
}

export function listTextsOf(page: PageData, key: string): string[] {
  const value = page.listTexts[key];
  if (value === undefined) {
    throw new Error(`[content] ${page.route} 缺少 listTexts.${key}`);
  }
  return value;
}

/** 缺失 label 时直接报错，避免页面静默渲染出空按钮 */
export function labelsOf(page: PageData): Record<string, string> {
  return new Proxy(page.labels, {
    get(target, prop, receiver) {
      if (typeof prop === 'string' && !(prop in target)) {
        throw new Error(`[content] ${page.route} 缺少 labels.${prop}`);
      }
      return Reflect.get(target, prop, receiver);
    },
  });
}

/** 站点级标签（页头、页脚、无障碍文案），同样缺失即报错 */
export function siteLabelsOf(site: SiteData): Record<string, string> {
  return new Proxy(site.labels, {
    get(target, prop, receiver) {
      if (typeof prop === 'string' && !(prop in target)) {
        throw new Error(`[content] content/site.md 缺少 labels.${prop}`);
      }
      return Reflect.get(target, prop, receiver);
    },
  });
}

export function fill(
  template: string | undefined,
  vars: Record<string, string | number> = {}
): string {
  if (template === undefined) throw new Error('[content] 缺少文案模板');
  return template.replace(/\{(\w+)\}/g, (_match, key: string) => {
    if (vars[key] === undefined) {
      throw new Error(`[content] 文案模板缺少变量 {${key}}：${template}`);
    }
    return String(vars[key]);
  });
}

/** 把反引号代码与 **加粗** 转成安全的内联 HTML */
export function inline(value: string): string {
  const escaped = value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
  return escaped
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
}
