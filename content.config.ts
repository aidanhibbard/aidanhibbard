import { defineContentConfig, defineCollection, z } from '@nuxt/content'

const entrySources = ['articles/**/*.md', 'projects/**/*.md', 'creative/**/*.md']

export default defineContentConfig({
  collections: {
    content: defineCollection({
      type: 'page',
      source: { include: '**', exclude: entrySources },
    }),
    // Everything in the home feed.
    entries: defineCollection({
      type: 'page',
      source: entrySources.map(include => ({ include })),
      schema: z.object({
        date: z.date(),
        updated: z.date().optional(),
        rawbody: z.string(),
        author: z.string().optional(),
        download: z.object({
          label: z.string(),
          url: z.string().url().startsWith('https://'),
        }).optional(),
        kind: z.enum(['article', 'project', 'creative']),
        // Optional display overrides for the feed tile.
        tile: z.object({
          name: z.string().optional(),
          edition: z.string().optional(),
          backgroundImage: z.string().optional(),
        }).optional(),
      }),
      indexes: [{ columns: ['date'] }],
    }),
  },
})
