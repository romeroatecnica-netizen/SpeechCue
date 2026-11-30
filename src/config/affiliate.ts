export const AMAZON_AFFILIATE_TAG = 'bastelar-21' as const;
export const AMAZON_ES_ORIGIN = 'https://www.amazon.es' as const;

export type AffiliateProductId = 'kindle' | 'headphones' | 'notebook' | 'speaker';

export interface AffiliateProductSpec {
  id: AffiliateProductId;
  searchQuery: string;
  indicativePrice: string;
  imagePath: string;
  href: string;
}

/**
 * Forces every Amazon link onto https://www.amazon.es and appends tag=bastelar-21.
 * Accepts either a raw search term string or an existing Amazon URL.
 */
export function buildAmazonEsUrl(queryOrUrl: string): string {
  const trimmed = queryOrUrl.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      const target = new URL(`${AMAZON_ES_ORIGIN}${parsed.pathname}${parsed.search}`);
      target.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
      return target.toString();
    } catch {
      // Fallback to search URL below
    }
  }

  const url = new URL(`${AMAZON_ES_ORIGIN}/s`);
  url.searchParams.set('k', trimmed);
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}

export const AFFILIATE_PRODUCTS: readonly AffiliateProductSpec[] = [
  {
    id: 'kindle',
    searchQuery: 'Kindle Paperwhite 16 GB',
    indicativePrice: '169,99 €',
    imagePath: '/src/assets/images/product_ereader_kindle_1796047341423.jpg',
    href: buildAmazonEsUrl('Kindle Paperwhite 16 GB'),
  },
  {
    id: 'headphones',
    searchQuery: 'auriculares bluetooth cancelacion ruido soundcore',
    indicativePrice: '49,99 €',
    imagePath: '/src/assets/images/product_headphones_anc_1796047340946.jpg',
    href: buildAmazonEsUrl('auriculares bluetooth cancelacion ruido soundcore'),
  },
  {
    id: 'notebook',
    searchQuery: 'Moleskine cuaderno clasico tapa dura A5',
    indicativePrice: '21,90 €',
    imagePath: '/src/assets/images/product_notebook_moleskine_1796047341364.jpg',
    href: buildAmazonEsUrl('Moleskine cuaderno clasico tapa dura A5'),
  },
  {
    id: 'speaker',
    searchQuery: 'JBL Go 4 altavoz bluetooth portatil',
    indicativePrice: '39,99 €',
    imagePath: '/src/assets/images/product_speaker_portable_1796047342527.jpg',
    href: buildAmazonEsUrl('JBL Go 4 altavoz bluetooth portatil'),
  },
] as const;
