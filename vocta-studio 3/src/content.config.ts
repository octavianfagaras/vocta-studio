import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

// STUDIO SPACES — one file per area (zona neagră, living, cyc wall, machiaj)
const spaces = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/spaces' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    dimensions: z.string().default('6 × 6 × 4,5 m'),
    cover: z.string(),
    order: z.number().default(99),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(99),
    includes: z.array(z.string()).default([]),
  }),
});

const portfolio = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/portfolio' }),
  schema: z.object({
    title: z.string(),
    client: z.string().optional(),
    category: z.enum(['Comercial', 'Evenimente', 'Portret', 'Produs']),
    cover: z.string(),
    year: z.number().optional(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
  }),
});

const studio = defineCollection({
  loader: file('./src/content/studio/info.json', { parser: (text) => ({ info: JSON.parse(text) }) }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    intro: z.string(),
    location: z.string(),
    email: z.string(),
    phone: z.string().optional(),
    instagram: z.string().optional(),
    facilities: z.array(z.object({ label: z.string(), detail: z.string() })),
  }),
});

// PRICING — one file per pricing page (studio / video / foto)
const pricing = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/pricing' }),
  schema: z.object({
    title: z.string(),
    intro: z.string(),
    note: z.string().optional(),
    items: z.array(z.object({
      label: z.string(),
      price: z.string(),
      detail: z.string().optional(),
    })),
  }),
});

export const collections = { spaces, services, portfolio, studio, pricing };
