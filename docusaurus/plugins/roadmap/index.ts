import path from 'path';
import fs from 'fs/promises';
import matter from 'gray-matter';
import type {LoadContext, Plugin} from '@docusaurus/types';

async function pathExists(p: string): Promise<boolean> {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

type RoadmapStatus = 'backlog' | 'upcoming' | 'beta' | 'released';

export type RoadmapItem = {
  slug: string;
  title: string;
  description: string;
  date: string | null;
  permalink: string;
  status: RoadmapStatus;
  cover: {type: 'image' | 'video'; src: string} | null;
  tags: string[];
};

export type RoadmapContent = {
  items: RoadmapItem[];
  generatedAt: string;
};

type PluginOptions = {
  releaseNotesDir?: string;
  releaseNotesRouteBasePath?: string;
  roadmapPath?: string;
};

const DEFAULT_RELEASE_DIR = 'release-notes';
const DEFAULT_RELEASE_NOTES_BASE = '/release-notes';
const DEFAULT_ROADMAP_PATH = '/roadmap';

async function walkMarkdown(dir: string): Promise<string[]> {
  const entries = await fs.readdir(dir, {withFileTypes: true});
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) return walkMarkdown(full);
      if (entry.isFile() && /\.mdx?$/.test(entry.name)) return [full];
      return [];
    }),
  );
  return nested.flat();
}

function extractCover(body: string): RoadmapItem['cover'] {
  // Strip fenced and inline code so example snippets in the body (e.g. a
  // release note documenting <VideoPlayer> usage) can't hijack the card cover.
  const cleanBody = body
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`\n]+`/g, '');
  const matchers: Array<{type: 'image' | 'video'; regex: RegExp}> = [
    {type: 'video', regex: /<VideoPlayer\b[^>]*\bsrc=["']([^"']+)["']/},
    {type: 'image', regex: /<img\b[^>]*\bsrc=["']([^"']+)["']/},
    {type: 'image', regex: /!\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/},
  ];
  let earliest: {index: number; cover: RoadmapItem['cover']} | null = null;
  for (const {type, regex} of matchers) {
    const m = regex.exec(cleanBody);
    if (m && m.index >= 0) {
      if (earliest === null || m.index < earliest.index) {
        earliest = {index: m.index, cover: {type, src: m[1]}};
      }
    }
  }
  return earliest ? earliest.cover : null;
}

function parseDateFromFilename(filename: string): string | null {
  // Docusaurus blog convention: YYYY-MM-DD-slug.md or MM-DD-slug.md under a year dir.
  const base = path.basename(filename, path.extname(filename));
  const isoMatch = base.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  const mdMatch = base.match(/^(\d{2})-(\d{2})(?:-|$)/);
  if (mdMatch) {
    const yearDir = path.basename(path.dirname(filename));
    if (/^\d{4}$/.test(yearDir)) {
      return `${yearDir}-${mdMatch[1]}-${mdMatch[2]}`;
    }
  }
  return null;
}

function slugFromFilename(filename: string): string {
  const base = path.basename(filename, path.extname(filename));
  // Strip leading date or month-day prefix so the slug is the "title" portion.
  return base
    .replace(/^\d{4}-\d{2}-\d{2}-?/, '')
    .replace(/^\d{2}-\d{2}-?/, '');
}

function buildPermalink(routeBasePath: string, slug: string): string {
  const base = routeBasePath.replace(/\/$/, '');
  return `${base}/${slug.replace(/^\//, '')}`;
}

function determineStatus(
  frontMatter: Record<string, unknown>,
  date: string | null,
  today: Date,
): RoadmapStatus {
  const raw = frontMatter.roadmap_status;
  if (typeof raw === 'string' && raw.trim()) {
    const normalized = raw.trim().toLowerCase();
    if (
      normalized === 'backlog' ||
      normalized === 'upcoming' ||
      normalized === 'beta' ||
      normalized === 'released'
    ) {
      return normalized;
    }
    return 'released';
  }
  if (!date) return 'released';
  const parsed = new Date(`${date}T00:00:00Z`);
  const todayUTC = new Date(
    Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()),
  );
  return parsed.getTime() > todayUTC.getTime() ? 'upcoming' : 'released';
}

export default async function roadmapPlugin(
  context: LoadContext,
  options: PluginOptions = {},
): Promise<Plugin<RoadmapContent>> {
  const releaseDir = path.join(
    context.siteDir,
    options.releaseNotesDir ?? DEFAULT_RELEASE_DIR,
  );
  const releaseNotesBasePath =
    options.releaseNotesRouteBasePath ?? DEFAULT_RELEASE_NOTES_BASE;
  const roadmapPath = options.roadmapPath ?? DEFAULT_ROADMAP_PATH;

  return {
    name: 'roadmap-plugin',

    getThemePath() {
      return path.resolve(__dirname, './theme');
    },

    getClientModules() {
      return [path.resolve(__dirname, './client/embed.js')];
    },

    getPathsToWatch() {
      return [path.join(releaseDir, '**/*.{md,mdx}')];
    },

    async loadContent() {
      if (!(await pathExists(releaseDir))) {
        return {items: [], generatedAt: new Date().toISOString()};
      }
      const files = await walkMarkdown(releaseDir);
      const today = new Date();

      const items = await Promise.all(
        files.map(async (file): Promise<RoadmapItem> => {
          const raw = await fs.readFile(file, {encoding: 'utf8'});
          const {data: frontMatter, content: body} = matter(raw);

          const fmDate =
            typeof frontMatter.date === 'string'
              ? frontMatter.date.slice(0, 10)
              : frontMatter.date instanceof Date
                ? frontMatter.date.toISOString().slice(0, 10)
                : null;
          const date = fmDate ?? parseDateFromFilename(file);

          const slug =
            typeof frontMatter.slug === 'string' && frontMatter.slug.trim()
              ? frontMatter.slug.trim().replace(/^\//, '')
              : slugFromFilename(file);

          const title =
            typeof frontMatter.title === 'string'
              ? frontMatter.title
              : slug.replace(/-/g, ' ');
          const description =
            typeof frontMatter.description === 'string'
              ? frontMatter.description
              : '';

          const tags = Array.isArray(frontMatter.tags)
            ? frontMatter.tags.filter((t): t is string => typeof t === 'string')
            : [];

          const status = determineStatus(frontMatter, date, today);
          const cover = extractCover(body);
          const permalink = buildPermalink(releaseNotesBasePath, slug);

          return {
            slug,
            title,
            description,
            date,
            permalink,
            status,
            cover,
            tags,
          };
        }),
      );

      return {items, generatedAt: new Date().toISOString()};
    },

    async contentLoaded({content, actions}) {
      const {createData, addRoute} = actions;
      const dataPath = await createData(
        'roadmap.json',
        JSON.stringify(content),
      );
      addRoute({
        path: roadmapPath,
        component: '@theme/RoadmapPage',
        modules: {content: dataPath},
        exact: true,
      });
    },
  };
}
