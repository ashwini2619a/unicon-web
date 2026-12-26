import { Radio, Sparkles } from 'lucide-react'
import type { SiteProfile } from '../data/profile'

export function CreatorTicker({ profile }: { profile: SiteProfile }) {
  const items = [
    { label: profile.brandName.toUpperCase(), accent: true },
    { label: profile.youtube.brandHandle, accent: false },
    { label: profile.ownerName, accent: false },
    { label: profile.youtube.nicheTag, accent: true },
    { label: 'Alan Wake LIVE Stream', accent: false },
    { label: 'Public Profile Hub', accent: false },
  ]

  const renderGroup = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-6 pr-6">
      {items.map((item, idx) => (
        <div key={`${prefix}-${idx}`} className="flex items-center gap-6">
          <span
            className={
              item.accent
                ? 'inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-500'
                : 'inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]'
            }
          >
            {item.accent ? (
              <Radio className="h-3 w-3 text-rose-500" aria-hidden="true" />
            ) : (
              <Sparkles className="h-3 w-3 text-amber-400/70" aria-hidden="true" />
            )}
            {item.label}
          </span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
        </div>
      ))}
    </div>
  )

  return (
    <div
      aria-label="Creator highlights ticker"
      className="marquee-track relative overflow-hidden border-b border-[var(--border)] bg-[var(--bg-subtle)]/75 py-3 backdrop-blur-sm"
    >
      <div className="flex w-max animate-unicon-marquee">
        {renderGroup('a')}
        {renderGroup('b')}
      </div>
    </div>
  )
}
