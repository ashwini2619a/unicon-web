import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Film, PlayCircle, PlusCircle, Radio, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { extractYouTubeVideoId, type SiteProfile } from '../data/profile'
import { PlatformLogo } from './Icons'
import { Reveal } from './Reveal'
import { SpotlightCard } from './SpotlightCard'

interface YouTubeSectionProps {
  profile: SiteProfile
  onOpenLinkStudio: () => void
  onNotify?: (message: string) => void
}

export function YouTubeSection({ profile, onOpenLinkStudio, onNotify }: YouTubeSectionProps) {
  const [copiedUrl, setCopiedUrl] = useState(false)
  const { youtube } = profile

  const validVideoIds = Array.from(
    new Set(
      youtube.featuredVideoUrls
        .map((url) => extractYouTubeVideoId(url))
        .filter((id): id is string => id !== null)
    )
  )

  const handleCopyChannelUrl = async () => {
    try {
      await navigator.clipboard.writeText(youtube.url)
      setCopiedUrl(true)
      onNotify?.('Copied YouTube channel URL')
      window.setTimeout(() => setCopiedUrl(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <section id="youtube" className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-rose-500/25 bg-rose-500/10 px-3 py-1 font-mono text-xs font-semibold text-rose-500">
                <PlatformLogo id="youtube" className="h-3.5 w-3.5" />
                YOUTUBE CREATOR HUB
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
                {youtube.channelTitle} on YouTube
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Home of Ashwini Kumar&apos;s gaming streams, story-driven playthroughs, and community broadcasts at{' '}
                <span className="font-mono font-medium text-[var(--text)]">{youtube.brandHandle}</span>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={handleCopyChannelUrl}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--text)] transition-colors hover:border-amber-500/40"
              >
                {copiedUrl ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    <span className="text-emerald-500">Channel URL Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[var(--text-muted)]" aria-hidden="true" />
                    <span>Copy Channel URL</span>
                  </>
                )}
              </motion.button>

              <motion.a
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                href={youtube.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-xl bg-rose-600 px-4 text-xs font-semibold text-white shadow-md shadow-rose-600/20 transition-colors hover:bg-rose-500"
              >
                <span>Open Channel</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal delay={0.06} className="lg:col-span-7">
            <SpotlightCard
              className="h-full p-6 sm:p-8"
              glowColor="rgba(244, 63, 94, 0.16)"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-rose-500">
                      <Radio className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                      FEATURED STREAM HIGHLIGHT
                    </span>
                    <span className="font-mono text-xs text-[var(--text-soft)]">
                      {youtube.nicheTag}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--text)]">
                    {youtube.featuredStreamTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                    {youtube.featuredStreamSummary}
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <a
                    href={youtube.streamsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 transition-all hover:-translate-y-0.5 hover:border-rose-500/40"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-soft)]">
                        Tab 01
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[var(--text)]">
                        Live Streams
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-soft)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-rose-500" />
                  </a>

                  <a
                    href={youtube.videosUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 transition-all hover:-translate-y-0.5 hover:border-amber-500/40"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-soft)]">
                        Tab 02
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[var(--text)]">
                        All Videos
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-soft)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-500" />
                  </a>

                  <a
                    href={youtube.shortsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5 transition-all hover:-translate-y-0.5 hover:border-amber-400/40"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-soft)]">
                        Tab 03
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[var(--text)]">
                        Shorts
                      </span>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-soft)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-amber-400" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <SpotlightCard className="h-full p-6 sm:p-8" glowColor="rgba(245, 158, 11, 0.16)">
              <div className="flex h-full flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-amber-600 dark:text-amber-300">
                      <Film className="h-3.5 w-3.5" aria-hidden="true" />
                      DIRECT EMBEDS
                    </span>
                    <span className="font-mono text-xs text-[var(--text-soft)]">
                      {validVideoIds.length} pinned
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-[var(--text)]">
                    {validVideoIds.length > 0 ? 'Featured Video Players' : 'Pin Your Top Videos'}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                    {validVideoIds.length > 0
                      ? 'Watch pinned broadcasts directly inside unicon or jump out to YouTube.'
                      : 'Share specific YouTube video or livestream links whenever ready — unicon turns them into clean embedded players automatically without fake placeholders.'}
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={youtube.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4 transition-all hover:-translate-y-0.5 hover:border-rose-500/40"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/15 text-rose-500">
                        <PlayCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text)]">
                          Subscribe on YouTube
                        </p>
                        <p className="font-mono text-[11px] text-[var(--text-muted)]">
                          youtube.com/{youtube.brandHandle}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-[var(--text-soft)]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={onOpenLinkStudio}
                    className="flex w-full items-center justify-between rounded-2xl border border-dashed border-[var(--border-strong)] bg-transparent p-4 text-left transition-all hover:-translate-y-0.5 hover:border-amber-500/50 hover:bg-amber-500/5"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/15 text-amber-500">
                        <PlusCircle className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-[var(--text)]">
                          Pin a YouTube Video URL
                        </p>
                        <p className="text-xs text-[var(--text-muted)]">
                          Paste any watch or live link in Link Studio
                        </p>
                      </div>
                    </div>
                    <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        {validVideoIds.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {validVideoIds.map((videoId) => (
              <motion.div
                key={videoId}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--surface)] shadow-lg"
              >
                <div className="aspect-video w-full bg-black">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                    title={`UNICON featured YouTube video ${videoId}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
