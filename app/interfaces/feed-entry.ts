import type { EntriesCollectionItem } from '@nuxt/content'

export type FeedEntry = Pick<
  EntriesCollectionItem,
  'path' | 'kind' | 'date' | 'tile' | 'title' | 'description'
>
