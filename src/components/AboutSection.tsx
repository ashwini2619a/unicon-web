import { Layers } from 'lucide-react'
import type { SiteProfile } from '../data/profile'
import { Reveal } from './Reveal'
import { SpotlightCard } from './SpotlightCard'

export function AboutSection({ profile }: { profile: SiteProfile }) {
  return (
    <section id="about" className="border-b border-[var(--border)] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-8 px-4 sm:px-6">
        <Reveal>
          <div className="space-y-2">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-1 font-mono text-xs font-semibold text-[var(--text-muted)]">
              <Layers className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
              ABOUT UNICON
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
              Identity &amp; Focus
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {profile.tagline}
            </p>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {profile.focusPillars.map((pillar, idx) => (
            <Reveal key={pillar.id} delay={idx * 0.08}>
              <SpotlightCard className="h-full p-6 hover:-translate-y-1">
                <div className="space-y-3">
                  <span className="inline-block rounded-lg border border-[var(--border)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-300">
                    {pillar.tag}
                  </span>
                  <h3 className="font-display text-lg font-bold text-[var(--text)]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                    {pillar.summary}
                  </p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="grid gap-3 rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Website Brand', value: profile.brandName },
              { label: 'Creator', value: profile.ownerName },
              { label: 'Primary Channel', value: profile.youtube.brandHandle },
              {
                label: 'Status',
                value: `${profile.profiles.filter((p) => Boolean(p.url)).length} Live / Expanding`,
              },
            ].map((fact) => (
              <div
                key={fact.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] px-4 py-3 transition-colors hover:border-amber-500/35"
              >
                <span className="block font-mono text-[10px] uppercase tracking-wider text-[var(--text-soft)]">
                  {fact.label}
                </span>
                <span className="font-display mt-1 block text-sm font-bold text-[var(--text)]">
                  {fact.value}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
