import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Mail, Share2, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import type { SiteProfile } from '../data/profile'
import { PlatformLogo } from './Icons'
import { Reveal } from './Reveal'

interface ConnectFooterProps {
  profile: SiteProfile
  onOpenLinkStudio: () => void
  onOpenCommandPalette: () => void
  onNotify?: (message: string) => void
}

export function ConnectFooter({
  profile,
  onOpenLinkStudio,
  onOpenCommandPalette,
  onNotify,
}: ConnectFooterProps) {
  const [copiedPage, setCopiedPage] = useState(false)

  const handleSharePage = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : profile.youtube.url
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedPage(true)
      onNotify?.('Website link copied to clipboard')
      window.setTimeout(() => setCopiedPage(false), 2000)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <footer id="connect" className="py-16">
      <div className="mx-auto max-w-6xl space-y-12 px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="animate-unicon-flare pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl"
            />

            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-2.5">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-500">
                  CONNECT WITH {profile.brandName.toUpperCase()}
                </span>
                <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                  Ready to connect or add your remaining links?
                </h2>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  Follow {profile.ownerName} on YouTube now, or open Link Studio to drop in LinkedIn, GitHub, X, Instagram, and contact details anytime.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <motion.a
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  href={profile.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-2xl bg-gradient-to-r from-rose-600 to-amber-600 px-5 text-xs font-semibold text-white shadow-md shadow-rose-600/20 transition-shadow hover:shadow-lg"
                >
                  <PlatformLogo id="youtube" className="h-4 w-4" />
                  <span>YouTube {profile.youtube.brandHandle}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </motion.a>

                {profile.contactEmail ? (
                  <a
                    href={`mailto:${profile.contactEmail}`}
                    className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-amber-500/50"
                  >
                    <Mail className="h-4 w-4 text-amber-500" aria-hidden="true" />
                    <span>{profile.contactEmail}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={onOpenLinkStudio}
                    className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-subtle)] px-5 text-xs font-semibold text-[var(--text)] transition-colors hover:border-amber-500/50"
                  >
                    <SlidersHorizontal className="h-4 w-4 text-amber-500" aria-hidden="true" />
                    <span>Configure Remaining Links</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleSharePage}
                  className="inline-flex h-11 items-center gap-2 rounded-2xl border border-[var(--border)] bg-transparent px-4 text-xs font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
                >
                  {copiedPage ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                      <span className="text-emerald-500">URL Copied</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" aria-hidden="true" />
                      <span>Share Site</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--text-soft)] sm:flex-row sm:items-center">
          <div className="flex items-center">
            <span>
              <strong className="font-semibold text-[var(--text)]">{profile.brandName}</strong> •{' '}
              {profile.ownerName}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-1.5 font-mono text-[11px] hover:text-[var(--text)]"
            >
              <Copy className="h-3 w-3" aria-hidden="true" />
              <span>Command Palette (Ctrl+K)</span>
            </button>
            <button
              type="button"
              onClick={onOpenLinkStudio}
              className="font-mono text-[11px] hover:text-[var(--text)]"
            >
              Link Studio
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
