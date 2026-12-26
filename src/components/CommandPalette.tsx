import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Copy, Laptop, Moon, Search, SlidersHorizontal, Sun, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { SiteProfile } from '../data/profile'
import type { ThemePreference } from '../hooks/useTheme'
import { cn } from '../lib/utils'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
  profile: SiteProfile
  onThemeChange: (theme: ThemePreference) => void
  onOpenLinkStudio: () => void
  onNotify?: (message: string) => void
}

interface CommandItem {
  id: string
  label: string
  hint: string
  group: string
  run: () => void
}

export function CommandPalette({
  isOpen,
  onClose,
  profile,
  onThemeChange,
  onOpenLinkStudio,
  onNotify,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const commands = useMemo<CommandItem[]>(() => {
    const profileActions: CommandItem[] = profile.profiles
      .filter((p) => Boolean(p.url))
      .map((p) => ({
        id: `open-${p.id}`,
        label: `Open ${p.platform} (${p.handle})`,
        hint: 'External link',
        group: 'Profiles',
        run: () => {
          window.open(p.url, '_blank', 'noopener,noreferrer')
          onClose()
        },
      }))

    return [
      ...profileActions,
      {
        id: 'copy-youtube-handle',
        label: `Copy YouTube handle (${profile.youtube.brandHandle})`,
        hint: 'Clipboard',
        group: 'Quick Actions',
        run: () => {
          navigator.clipboard?.writeText(profile.youtube.brandHandle).catch(() => {})
          onNotify?.(`Copied ${profile.youtube.brandHandle} to clipboard`)
          onClose()
        },
      },
      {
        id: 'open-link-studio',
        label: 'Open Link Studio (Add LinkedIn & Social URLs)',
        hint: 'Customize',
        group: 'Quick Actions',
        run: () => {
          onClose()
          onOpenLinkStudio()
        },
      },
      {
        id: 'jump-youtube',
        label: 'Jump to YouTube Creator Hub',
        hint: '#youtube',
        group: 'Navigate',
        run: () => {
          document.getElementById('youtube')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
      {
        id: 'jump-profiles',
        label: 'Jump to LinkedIn & Public Profiles',
        hint: '#profiles',
        group: 'Navigate',
        run: () => {
          document.getElementById('profiles')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
      {
        id: 'jump-about',
        label: 'Jump to About unicon',
        hint: '#about',
        group: 'Navigate',
        run: () => {
          document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
          onClose()
        },
      },
      {
        id: 'theme-dark',
        label: 'Switch Theme: Dark',
        hint: 'Appearance',
        group: 'Theme',
        run: () => {
          onThemeChange('dark')
          onClose()
        },
      },
      {
        id: 'theme-light',
        label: 'Switch Theme: Light',
        hint: 'Appearance',
        group: 'Theme',
        run: () => {
          onThemeChange('light')
          onClose()
        },
      },
      {
        id: 'theme-system',
        label: 'Switch Theme: System',
        hint: 'Appearance',
        group: 'Theme',
        run: () => {
          onThemeChange('system')
          onClose()
        },
      },
    ]
  }, [onClose, onNotify, onOpenLinkStudio, onThemeChange, profile])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.hint.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setActiveIndex(0)
      window.setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [isOpen])

  const safeIndex = Math.min(activeIndex, Math.max(0, filtered.length - 1))

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((prev) => Math.min(prev + 1, Math.max(0, filtered.length - 1)))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((prev) => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter' && filtered[safeIndex]) {
      e.preventDefault()
      filtered[safeIndex].run()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 px-4 pt-20 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
          onClick={onClose}
          onKeyDown={handleKeyDown}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[var(--border)] px-4 py-3.5">
              <Search className="h-4 w-4 text-[var(--text-muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setActiveIndex(0)
                }}
                placeholder="Jump to YouTube, LinkedIn, Link Studio, or theme..."
                className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--text-soft)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-xs text-[var(--text-soft)]">
                  No matching commands found for &ldquo;{query}&rdquo;.
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const selected = idx === safeIndex
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={cmd.run}
                      className={cn(
                        'flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-xs transition-colors',
                        selected
                          ? 'bg-gradient-to-r from-amber-500 to-rose-600 text-white'
                          : 'text-[var(--text)] hover:bg-[var(--bg-subtle)]'
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        {cmd.id.startsWith('open-') && cmd.id !== 'open-link-studio' && (
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {cmd.id === 'copy-youtube-handle' && (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {cmd.id === 'open-link-studio' && (
                          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {cmd.id === 'theme-dark' && <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
                        {cmd.id === 'theme-light' && <Sun className="h-3.5 w-3.5" aria-hidden="true" />}
                        {cmd.id === 'theme-system' && (
                          <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        <span className="font-medium">{cmd.label}</span>
                      </div>
                      <span
                        className={cn(
                          'font-mono text-[10px]',
                          selected ? 'text-amber-100' : 'text-[var(--text-soft)]'
                        )}
                      >
                        {cmd.hint}
                      </span>
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
