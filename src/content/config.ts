import { defineCollection, z } from 'astro:content';

export const artworkKinds = [
  'Commission',
  'Personal',
  'Cryptid Journal',
  'Challenge',
  'Emote / Asset',
] as const;

const artworks = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    image: z.string(),
    kind: z.enum(artworkKinds),
    publishDate: z.coerce.date(),
    commissioned: z.boolean().default(false),
    alt: z.string(),
    blurb: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const videos = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    platform: z.enum(['Twitch', 'YouTube', 'Shorts / TikTok']),
    url: z.string().url(),
    thumbnail: z.string().optional(),
    gameOrProject: z.string().optional(),
    publishDate: z.coerce.date(),
    featured: z.boolean().default(false),
  }),
});

const streamWeeks = defineCollection({
  type: 'content',
  schema: z.object({
    weekOf: z.coerce.date(),
    neoNights: z.array(z.string()).default([]),
    amaNights: z.array(z.string()),
    specialEvents: z.array(z.string()).default([]),
    notes: z.string().optional(),
  }),
});

export const collections = { artworks, videos, streamWeeks };
