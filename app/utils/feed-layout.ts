import type { FeedTileSize } from '~/types/feed-tile-size'

// Wide tiles stay on an edge so mobile rows pack evenly.
const ROWS: FeedTileSize[][] = [
  ['portrait', 'portrait', 'portrait', 'portrait'],
  ['portrait', 'portrait', 'portrait', 'portrait'],
  ['portrait', 'portrait', 'portrait', 'portrait'],
  ['beside', 'beside', 'wide'],
  ['portrait', 'portrait', 'portrait', 'portrait'],
  ['wide', 'beside', 'beside'],
]

export const feedLayout = (count: number): FeedTileSize[] => {
  const tiles: FeedTileSize[] = []
  let row = 0
  while (tiles.length < count) {
    tiles.push(...(ROWS[row % ROWS.length] ?? []))
    row++
  }
  return tiles
}
