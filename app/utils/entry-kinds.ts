import type { Component } from 'vue'
import type { EntryKind } from '~/types/entry-kind'
import { Box, FileText, Palette } from '@lucide/vue'

export const entryKinds: Record<EntryKind, { icon: Component, label: string, plural: string, background: string }> = {
  article: { icon: FileText, label: 'Article', plural: 'Articles', background: 'bg-[#242e39]' },
  project: { icon: Box, label: 'Project', plural: 'Projects', background: 'bg-[#233531]' },
  creative: { icon: Palette, label: 'Creative', plural: 'Creative', background: 'bg-[#302b39]' },
}
