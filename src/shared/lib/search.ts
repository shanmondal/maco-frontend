import { StaticImageData } from 'next/image';
import { principals } from '@/data/principals';

export interface SearchResultItem {
  id: string;
  type: 'product' | 'principal';
  title: string;
  subtitle?: string;
  description?: string;
  principalName: string;
  principalSlug: string;
  image?: StaticImageData | string;
  tags?: string[];
  href: string;
}

// Build the search index dynamically from all principals and products
function buildSearchIndex(): SearchResultItem[] {
  const index: SearchResultItem[] = [];

  for (const p of principals) {
    if (!p) continue;

    // 1. Add Principal record
    index.push({
      id: `principal-${p.slug}`,
      type: 'principal',
      title: p.principal,
      subtitle: p.title,
      description: p.description,
      principalName: p.principal,
      principalSlug: p.slug,
      image: p.logo || p.image,
      tags: p.tags || [],
      href: `/principals/${p.slug}`,
    });

    // 2. Add Product records
    if (Array.isArray(p.products)) {
      for (const prod of p.products) {
        if (!prod) continue;
        const rawProd = prod as any;
        const title = rawProd.title || rawProd.model || rawProd.name || rawProd.id;
        const prodId = rawProd.id || rawProd.slug || title;

        index.push({
          id: `product-${p.slug}-${prodId}`,
          type: 'product',
          title: title,
          subtitle: rawProd.description ? rawProd.description.slice(0, 80) + '...' : undefined,
          description: rawProd.description || '',
          principalName: p.principal,
          principalSlug: p.slug,
          image: rawProd.image || p.logo || p.image,
          tags: rawProd.tags || [],
          href: `/principals/${p.slug}#${prodId}`,
        });
      }
    }
  }

  return index;
}

let cachedIndex: SearchResultItem[] | null = null;

export function getSearchIndex(): SearchResultItem[] {
  if (!cachedIndex) {
    cachedIndex = buildSearchIndex();
  }
  return cachedIndex;
}

export function searchCatalog(query: string, maxResults = 8): SearchResultItem[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const index = getSearchIndex();
  const tokens = q.split(/\s+/).filter(Boolean);

  const scored = index.map((item) => {
    const titleLower = item.title.toLowerCase();
    const principalLower = item.principalName.toLowerCase();
    const descLower = (item.description || '').toLowerCase();
    const tagsLower = (item.tags || []).map((t) => t.toLowerCase());

    let score = 0;

    // Title matches
    if (titleLower === q) {
      score += 120;
    } else if (titleLower.startsWith(q)) {
      score += 90;
    } else if (titleLower.includes(q)) {
      score += 60;
    }

    // Principal name matches
    if (principalLower === q) {
      score += 100;
    } else if (principalLower.startsWith(q)) {
      score += 70;
    } else if (principalLower.includes(q)) {
      score += 40;
    }

    // Tags matches
    for (const tag of tagsLower) {
      if (tag === q) score += 50;
      else if (tag.includes(q)) score += 25;
    }

    // Description matches
    if (descLower.includes(q)) {
      score += 15;
    }

    // Token matching bonus
    for (const token of tokens) {
      if (titleLower.includes(token)) score += 15;
      if (principalLower.includes(token)) score += 10;
      if (descLower.includes(token)) score += 5;
    }

    // Give slight preference to products when searching specific product terms
    if (item.type === 'product' && score > 0) {
      score += 5;
    }

    return { item, score };
  });

  return scored
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item)
    .slice(0, maxResults);
}
