import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

export default defineContentConfig({
  collections: {
    docs: defineCollection({
      type: 'page',
      source: '**/*.md',
      schema: z.object({
        keywords: z.array(z.string()).optional(),
        rawbody: z.string(),
      }),
    }),
  },
})
