import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Radio, Sparkles, Tv } from 'lucide-react'
import { useEffect, useState } from 'react'
import type { SiteProfile } from '../data/profile'
import { cn } from '../lib/utils'
import { AmbientParticles } from './AmbientParticles'
import { PlatformLogo, UniconLogoBanner } from './Icons'
import { SpotlightCard } from './SpotlightCard'
import { TiltCard } from './TiltCard'

interface HeroSectionProps {
  profile: SiteProfile
  onOpenLinkStudio: () => void
  onNotify?: (message: string) => void
}

const rotatingFocus = [
  'Gaming & Live Streams on @unicon26k',
  'Alan Wake Story Playthroughs & Commentary',
  'Unified Public Profile & Creator Hub',
  'Built by Ashwini Kumar',
]

export function HeroSection({ profile, onOpenLinkStudio, onNotify }: HeroSectionProps) {
  const [copiedHandle, setCopiedHandle] = useState(false)
  const [focusIndex, setFocusIndex] = useState(0)

  const activeProfiles = profile.profiles.filter((item) => Boolean(item.url))

  useEffect(() => {
    const timer = window.setInterval(() => {
      setFocusIndex((prev) => (prev + 1) % rotatingFocus.length)
    }, 3000)
    return () => window.clearInterval(timer)
  }, [])

  const handleCopyHandle = async () => {
    try {
      await navigator.clipboard.writeText(profile.youtube.brandHandle)
      setCopiedHandle(true)
      onNotify?.(`Copied ${profile.youtube.brandHandle} to clipboard`)
      window.setTimeout(() => setCopiedHandle(false), 2000)
    } catch {
      // Clipboard fallback ignored
    }
  }

  return (
    <section
      id="overview"
      className="relative overflow-hidden border-b border-[var(--border)] py-14 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="unicon-grid-bg pointer-events-none absolute inset-0 opacity-70"
      />
      <AmbientParticles />
      <div
        aria-hidden="true"
        className="animate-unicon-flare pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-amber-500/15 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="space-y-6 lg:col-span-6"
        >
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] shadow-sm backdrop-blur-md">
            <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-emerald-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              ONLINE
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              •
            </span>
            <span className="font-display font-semibold text-[var(--text)]">
              {profile.brandName}
            </span>
            <span aria-hidden="true" className="text-[var(--border-strong)]">
              •
            </span>
            <div className="relative h-4 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={focusIndex}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="block font-mono text-[11px] text-amber-600 dark:text-amber-300"
                >
                  {rotatingFocus[focusIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text)] sm:text-5xl lg:text-6xl">
              {profile.ownerName}
              <span className="mt-1.5 block bg-gradient-to-r from-amber-400 via-rose-400 to-amber-200 bg-clip-text text-transparent">
                known online as {profile.brandName}
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {profile.bio}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.a
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              href={profile.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2.5 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 px-6 text-sm font-semibold text-white shadow-lg shadow-rose-600/25 transition-shadow hover:shadow-xl hover:shadow-amber-500/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-500"
            >
              <PlatformLogo id="youtube" className="h-4 w-4" />
              <span>Watch {profile.youtube.brandHandle}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </motion.a>

            <motion.a
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              href="#profiles"
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-amber-500/50 focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              <Sparkles className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>Public Profiles</span>
            </motion.a>

            <motion.button
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleCopyHandle}
              className="inline-flex h-12 items-center gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 font-mono text-xs font-medium text-[var(--text-muted)] transition-colors hover:border-amber-500/40 hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              {copiedHandle ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  <span className="text-emerald-500">Copied {profile.youtube.brandHandle}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{profile.youtube.brandHandle}</span>
                </>
              )}
            </motion.button>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {profile.profiles.map((item) => {
              const isLive = Boolean(item.url)
              return isLive ? (
                <motion.a
                  whileHover={{ y: -1, scale: 1.03 }}
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-500/20 dark:text-emerald-300"
                >
                  <PlatformLogo id={item.id} className="h-3.5 w-3.5" />
                  <span>{item.platform}</span>
                </motion.a>
              ) : (
                <a
                  key={item.id}
                  href="#profiles"
                  className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)]/75 px-3 py-1.5 text-xs font-medium text-[var(--text-soft)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-muted)]"
                >
                  <PlatformLogo id={item.id} className="h-3.5 w-3.5" />
                  <span>{item.platform}</span>
                </a>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <TiltCard className="rounded-3xl">
            <SpotlightCard
              className="border-amber-500/25 p-5 shadow-2xl shadow-amber-950/15 dark:shadow-black/60 sm:p-6"
              glowColor="rgba(245, 158, 11, 0.18)"
            >
              {/* Official Cleaned UNICON Cinematic Logo Frame */}
              <div className="group relative overflow-hidden rounded-2xl border border-amber-500/30 bg-[#0b0d12] shadow-inner">
                <UniconLogoBanner
                  variant="full"
                  className="aspect-[16/7] w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent animate-unicon-shimmer"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 py-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-amber-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
                    Official Brand Mark
                  </span>
                  <button
                    type="button"
                    onClick={onOpenLinkStudio}
                    className="pointer-events-auto rounded-lg border border-white/15 bg-black/50 px-2.5 py-1 font-mono text-[10px] font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-amber-400/60 hover:text-amber-300"
                  >
                    Edit Links
                  </button>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-rose-500/25 bg-rose-500/5 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-rose-500">
                      <Radio className="h-3.5 w-3.5" aria-hidden="true" />
                      Primary Channel
                    </span>
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
                      LIVE
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-bold text-[var(--text)]">
                        {profile.youtube.channelTitle} ({profile.youtube.brandHandle})
                      </p>
                      <p className="text-xs text-[var(--text-muted)]">
                        {profile.youtube.nicheTag}
                      </p>
                    </div>
                    <a
                      href={profile.youtube.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Open UNICON YouTube channel"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-600 text-white shadow-md shadow-rose-600/25 transition-transform hover:scale-105 hover:bg-rose-500"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={profile.youtube.streamsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-3 text-xs font-medium text-[var(--text)] transition-all hover:-translate-y-0.5 hover:border-amber-500/40"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Tv className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                      Live Streams
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-soft)]" aria-hidden="true" />
                  </a>

                  <a
                    href={profile.youtube.videosUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3.5 py-3 text-xs font-medium text-[var(--text)] transition-all hover:-translate-y-0.5 hover:border-rose-500/40"
                  >
                    <span className="inline-flex items-center gap-2">
                      <PlatformLogo id="youtube" className="h-3.5 w-3.5 text-rose-500" />
                      Uploads
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-soft)]" aria-hidden="true" />
                  </a>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[var(--text-muted)]">
                      Public Profiles Status
                    </span>
                    <span className="font-mono font-semibold text-[var(--text)]">
                      {activeProfiles.length} of {profile.profiles.length} connected
                    </span>
                  </div>
                  <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-[var(--border)]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.round((activeProfiles.length / profile.profiles.length) * 100)}%`,
                      }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        'h-full rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-amber-300'
                      )}
                    />
                  </div>
                  <p className="mt-2 text-[11px] text-[var(--text-soft)]">
                    YouTube is active now. LinkedIn and remaining public handles are staged and ready to plug in.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}
