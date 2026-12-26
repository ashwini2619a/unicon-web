import { Laptop, Moon, Search, SlidersHorizontal, Sun } from 'lucide-react'
import type { ThemePreference } from '../hooks/useTheme'
import { cn } from '../lib/utils'

interface NavbarProps {
  brandWordmark: string
  youtubeHandle: string
  theme: ThemePreference
  onThemeChange: (theme: ThemePreference) => void
  onOpenCommandPalette: () => void
  onOpenLinkStudio: () => void
  activeProfileCount: number
  totalProfileCount: number
}

const navLinks = [
  { href: '#overview', label: 'Overview' },
  { href: '#youtube', label: 'YouTube' },
  { href: '#profiles', label: 'Profiles' },
  { href: '#about', label: 'About' },
  { href: '#connect', label: 'Connect' },
]

export function Navbar({
  brandWordmark,
  youtubeHandle,
  theme,
  onThemeChange,
  onOpenCommandPalette,
  onOpenLinkStudio,
  activeProfileCount,
  totalProfileCount,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
        <a
          href="#overview"
          aria-label={`${brandWordmark} home`}
          className="group flex flex-col justify-center rounded-xl py-0.5 leading-tight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <span className="font-display text-lg font-bold tracking-tight text-[var(--text)] transition-colors group-hover:text-amber-500">
            {brandWordmark}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {youtubeHandle}
          </span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-1.5 text-sm font-medium text-[var(--text-muted)] transition-all hover:bg-[var(--surface-elevated)] hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-amber-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--text-muted)] transition-all hover:border-amber-500/40 hover:text-[var(--text)] focus-visible:outline-2 focus-visible:outline-amber-500"
            aria-label="Open quick command palette"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Quick Jump</span>
            <kbd className="hidden rounded border border-[var(--border)] bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--text-soft)] sm:inline">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenLinkStudio}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3 text-xs font-semibold text-amber-700 transition-all hover:bg-amber-500/20 dark:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-500"
            title="Configure or add your public profile links"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Links</span>
            <span className="font-mono text-[11px]">
              {activeProfileCount}/{totalProfileCount}
            </span>
          </button>

          <div
            role="radiogroup"
            aria-label="Theme preference"
            className="inline-flex items-center rounded-xl border border-[var(--border)] bg-[var(--surface)] p-0.5"
          >
            {(
              [
                { value: 'light', label: 'Light theme', Icon: Sun },
                { value: 'dark', label: 'Dark theme', Icon: Moon },
                { value: 'system', label: 'System theme', Icon: Laptop },
              ] as const
            ).map(({ value, label, Icon }) => {
              const selected = theme === value
              return (
                <button
                  key={value}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  aria-label={label}
                  title={label}
                  onClick={() => onThemeChange(value)}
                  className={cn(
                    'flex h-9 w-9 items-center justify-center rounded-lg transition-all focus-visible:outline-2 focus-visible:outline-amber-500',
                    selected
                      ? 'bg-gradient-to-br from-amber-500 to-rose-600 text-white shadow-sm'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <nav
        aria-label="Mobile section navigation"
        className="flex items-center gap-1 overflow-x-auto border-t border-[var(--border)] px-4 py-2 md:hidden"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="inline-flex min-h-9 shrink-0 items-center rounded-lg px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:bg-[var(--surface-elevated)] hover:text-[var(--text)]"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
