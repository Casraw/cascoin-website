/**
 * Ghost Content API Client (Server-Side / Build-Time)
 * 
 * Fetches blog posts from Ghost at build time so content is rendered
 * directly into the HTML (SEO & AI-crawler friendly).
 */

const GHOST_URL = import.meta.env.PUBLIC_GHOST_URL || 'https://cms.cascoin.net';
const GHOST_KEY = import.meta.env.PUBLIC_GHOST_CONTENT_API_KEY || '';

export interface GhostPost {
  id: string;
  title: string;
  slug: string;
  html: string;
  excerpt: string;
  feature_image: string | null;
  published_at: string;
  updated_at: string;
  reading_time: number;
  meta_title: string | null;
  meta_description: string | null;
  tags: GhostTag[];
}

export interface GhostTag {
  id: string;
  name: string;
  slug: string;
}

/**
 * Fetch all published posts from Ghost Content API
 */
export async function getAllPosts(): Promise<GhostPost[]> {
  if (!GHOST_KEY) {
    console.warn('[Ghost] No PUBLIC_GHOST_CONTENT_API_KEY set. Returning empty posts.');
    return [];
  }

  try {
    const url = `${GHOST_URL}/ghost/api/content/posts/?key=${GHOST_KEY}&limit=all&include=tags&fields=id,title,slug,html,excerpt,feature_image,published_at,updated_at,reading_time,meta_title,meta_description`;
    const res = await fetch(url);

    if (!res.ok) {
      console.error(`[Ghost] API error: ${res.status} ${res.statusText}`);
      return [];
    }

    const data = await res.json();
    return data.posts || [];
  } catch (error) {
    console.error('[Ghost] Failed to fetch posts:', error);
    return [];
  }
}

/**
 * Fetch a single post by slug
 */
export async function getPostBySlug(slug: string): Promise<GhostPost | null> {
  if (!GHOST_KEY) return null;

  try {
    const url = `${GHOST_URL}/ghost/api/content/posts/slug/${slug}/?key=${GHOST_KEY}&include=tags`;
    const res = await fetch(url);

    if (!res.ok) return null;

    const data = await res.json();
    return data.posts?.[0] || null;
  } catch (error) {
    console.error('[Ghost] Failed to fetch post:', error);
    return null;
  }
}

/**
 * Format a date for display
 */
export function formatPostDate(dateString: string, locale = 'en'): string {
  return new Date(dateString).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
