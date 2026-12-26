import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Clock3, Copy, Plus, Search, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import type { SiteProfile, SocialCategory, SocialPlatformId } from '../data/profile'
import { cn } from '../lib/utils'
import { PlatformLogo } from './Icons'
import { Reveal } from './Reveal'
import { SpotlightCard } from './SpotlightCard'

interface ProfilesSectionProps {
  profile: SiteProfile
  onOpenLinkStudio: (focusPlatform?: SocialPlatformId) => void
  onNotify?: (message: string) => void
}

const CATEGORIES: Array<'All' | SocialCategory> = [
  'All',
  'Creator',
  'Professional',
  'Developer',
  'Social',
  'Community',
]

export function ProfilesSection({ profile, onOpenLinkStudio, onNotify }: ProfilesSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | SocialCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const filtered = profile.profiles.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory
    const q = searchQuery.trim().toLowerCase()
    const matchesQuery =
      !q ||
      item.platform.toLowerCase().includes(q) ||
      item.handle.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q)
    return matchesCategory && matchesQuery
  })

  const connectedCount = profile.profiles.filter((item) => Boolean(item.url)).length
  const pendingCount = profile.profiles.length - connectedCount

  const handleCopyUrl = async (id: string, platform: string, url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopiedId(id)
      onNotify?.(`Copied ${platform} URL`)
      window.setTimeout(() => setCopiedId(null), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <section id="profiles" className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 font-mono text-xs font-semibold text-amber-600 dark:text-amber-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                PUBLIC PROFILES DIRECTORY
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                LinkedIn &amp; Public Profiles
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Every verified channel and social handle for {profile.ownerName} ({profile.brandName}).{' '}
                <span className="font-mono text-xs text-[var(--text)]">
                  {connectedCount} active • {pendingCount} staged for your links
                </span>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-soft)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Filter public profiles"
                  placeholder="Filter profiles..."
                  className="h-10 w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] pl-9 pr-3 text-xs text-[var(--text)] placeholder:text-[var(--text-soft)] focus:border-amber-500 focus:outline-none sm:w-44"
                />
              </div>

              <div
                role="tablist"
                aria-label="Filter public profiles by category"
                className="flex flex-wrap gap-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1"
              >
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(category)}
                      className={cn(
                        'relative rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-amber-500',
                        active
                          ? 'text-white'
                          : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="profile-category-pill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 shadow-sm"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </Reveal>

        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => {
              const isConnected = Boolean(item.url)
              const isYouTube = item.id === 'youtube'

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25, delay: idx * 0.03 }}
                >
                  <SpotlightCard
                    glowColor={
                      isYouTube
                        ? 'rgba(244, 63, 94, 0.16)'
                        : isConnected
                          ? 'rgba(16, 185, 129, 0.14)'
                          : 'rgba(245, 158, 11, 0.12)'
                    }
                    className={cn(
                      'h-full p-5 transition-transform duration-200 hover:-translate-y-1',
                      isConnected
                        ? 'border-[var(--border-strong)] shadow-lg shadow-amber-950/5'
                        : 'border-dashed opacity-95'
                    )}
                  >
                    <div className="flex h-full flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div
                            className={cn(
                              'flex h-11 w-11 items-center justify-center rounded-2xl border transition-transform duration-200 group-hover:scale-105',
                              isYouTube
                                ? 'border-rose-500/30 bg-rose-500/15 text-rose-500'
                                : isConnected
                                  ? 'border-amber-500/30 bg-amber-500/15 text-amber-500'
                                  : 'border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)]'
                            )}
                          >
                            <PlatformLogo id={item.id} className="h-5 w-5" />
                          </div>

                          {isConnected ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--text-soft)]">
                              <Clock3 className="h-3 w-3" aria-hidden="true" />
                              Coming Soon
                            </span>
                          )}
                        </div>

                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="font-display text-lg font-bold text-[var(--text)]">
                              {item.platform}
                            </h3>
                            <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-soft)]">
                              {item.category}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-xs font-medium text-amber-600 dark:text-amber-300">
                            {item.handle}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      {isConnected ? (
                        <div className="flex items-center gap-2 border-t border-[var(--border)] pt-4">
                          <a
                            href={item.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--text)] px-3 text-xs font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
                          >
                            <span>Visit {item.platform}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyUrl(item.id, item.platform, item.url)}
                            aria-label={`Copy ${item.platform} URL`}
                            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                          >
                            {copiedId === item.id ? (
                              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between gap-2 border-t border-[var(--border)] pt-4">
                          <span className="text-[11px] text-[var(--text-soft)]">
                            Ready for your URL
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenLinkStudio(item.id)}
                            className="inline-flex h-8 items-center gap-1 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3 text-xs font-semibold text-amber-700 transition-colors hover:bg-amber-500/20 dark:text-amber-300"
                          >
                            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Add Link</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="rounded-3xl border border-dashed border-[var(--border)] py-10 text-center text-xs text-[var(--text-soft)]">
            No profiles match &ldquo;{searchQuery}&rdquo;. Clear the search or switch category tabs.
          </div>
        )}
      </div>
    </section>
  )
}
