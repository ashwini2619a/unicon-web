import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy, RotateCcw, Save, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import {
  defaultProfile,
  extractYouTubeVideoId,
  generateProfilePatchSnippet,
  mergeProfileWithOverrides,
  sanitizeExternalUrl,
  type ProfileOverrides,
  type SiteProfile,
  type SocialPlatformId,
} from '../data/profile'
import { PlatformLogo } from './Icons'

interface LinkStudioModalProps {
  isOpen: boolean
  focusPlatform?: SocialPlatformId
  profile: SiteProfile
  overrides: ProfileOverrides
  onSave: (next: ProfileOverrides) => void
  onReset: () => void
  onClose: () => void
  onNotify?: (message: string) => void
}

export function LinkStudioModal({
  isOpen,
  focusPlatform,
  profile,
  overrides,
  onSave,
  onReset,
  onClose,
  onNotify,
}: LinkStudioModalProps) {
  const [urls, setUrls] = useState<Partial<Record<SocialPlatformId, string>>>({})
  const [handles, setHandles] = useState<Partial<Record<SocialPlatformId, string>>>({})
  const [contactEmail, setContactEmail] = useState('')
  const [tagline, setTagline] = useState('')
  const [videoListText, setVideoListText] = useState('')
  const [errorMsg, setErrorMsg] = useState<string | null>(null)
  const [copiedJson, setCopiedJson] = useState(false)

  useEffect(() => {
    if (!isOpen) return
    const nextUrls: Partial<Record<SocialPlatformId, string>> = {}
    const nextHandles: Partial<Record<SocialPlatformId, string>> = {}
    for (const item of profile.profiles) {
      nextUrls[item.id] = item.url
      nextHandles[item.id] = item.handle === 'Link pending' ? '' : item.handle
    }
    setUrls(nextUrls)
    setHandles(nextHandles)
    setContactEmail(overrides.contactEmail ?? profile.contactEmail ?? '')
    setTagline(overrides.tagline ?? profile.tagline)
    setVideoListText((overrides.featuredVideoUrls ?? profile.youtube.featuredVideoUrls).join('\n'))
    setErrorMsg(null)
  }, [isOpen, overrides, profile])

  useEffect(() => {
    if (!isOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen || !focusPlatform) return
    const el = document.getElementById(`studio-url-${focusPlatform}`)
    el?.focus()
  }, [isOpen, focusPlatform])

  const buildNextOverrides = (): ProfileOverrides | null => {
    const cleanUrls: Partial<Record<SocialPlatformId, string>> = {}
    for (const item of defaultProfile.profiles) {
      const raw = (urls[item.id] ?? '').trim()
      if (!raw) {
        cleanUrls[item.id] = ''
        continue
      }
      const safe = sanitizeExternalUrl(raw)
      if (!safe) {
        setErrorMsg(`Invalid URL for ${item.platform}. Use a valid https:// link.`)
        return null
      }
      cleanUrls[item.id] = safe
    }

    const rawVideos = videoListText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)

    for (const line of rawVideos) {
      if (!extractYouTubeVideoId(line)) {
        setErrorMsg(`Unrecognized YouTube video link or ID: "${line}"`)
        return null
      }
    }

    return {
      tagline: tagline.trim() || undefined,
      contactEmail: contactEmail.trim(),
      profileUrls: cleanUrls,
      profileHandles: handles,
      featuredVideoUrls: rawVideos,
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const next = buildNextOverrides()
    if (!next) return
    onSave(next)
    onNotify?.('Links saved to unicon preview')
    onClose()
  }

  const handleCopyConfig = async () => {
    const next = buildNextOverrides()
    if (!next) return
    const merged = mergeProfileWithOverrides(defaultProfile, next)
    const snippet = generateProfilePatchSnippet(merged)
    try {
      await navigator.clipboard.writeText(snippet)
      setCopiedJson(true)
      onNotify?.('Copied JSON config')
      window.setTimeout(() => setCopiedJson(false), 2000)
    } catch {
      // Ignore clipboard failures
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="unicon Link Studio"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-6 py-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[var(--text)]">
                  unicon Link Studio
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Plug in LinkedIn, social profiles, email, or YouTube video links to preview immediately in your browser.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Link Studio"
                className="rounded-xl p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 overflow-y-auto px-6 py-5">
              {errorMsg && (
                <div
                  role="alert"
                  className="rounded-2xl border border-rose-500/40 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-500"
                >
                  {errorMsg}
                </div>
              )}

              <div className="space-y-3">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-soft)]">
                  Public Profiles
                </h3>
                <div className="space-y-3">
                  {defaultProfile.profiles.map((item) => (
                    <div
                      key={item.id}
                      className="grid gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3 sm:grid-cols-12"
                    >
                      <div className="flex items-center gap-2 sm:col-span-3">
                        <PlatformLogo id={item.id} className="h-4 w-4 text-amber-500" />
                        <span className="text-xs font-semibold text-[var(--text)]">
                          {item.platform}
                        </span>
                      </div>
                      <div className="sm:col-span-6">
                        <label htmlFor={`studio-url-${item.id}`} className="sr-only">
                          {item.platform} URL
                        </label>
                        <input
                          id={`studio-url-${item.id}`}
                          type="text"
                          value={urls[item.id] ?? ''}
                          onChange={(e) =>
                            setUrls((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder={`https://... (${item.platform} URL)`}
                          className="h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 text-xs text-[var(--text)] placeholder:text-[var(--text-soft)] focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label htmlFor={`studio-handle-${item.id}`} className="sr-only">
                          {item.platform} handle
                        </label>
                        <input
                          id={`studio-handle-${item.id}`}
                          type="text"
                          value={handles[item.id] ?? ''}
                          onChange={(e) =>
                            setHandles((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder="@handle"
                          className="h-9 w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 font-mono text-xs text-[var(--text)] placeholder:text-[var(--text-soft)] focus:border-amber-500 focus:outline-none"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="studio-email"
                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-soft)]"
                  >
                    Contact Email
                  </label>
                  <input
                    id="studio-email"
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 text-xs text-[var(--text)] placeholder:text-[var(--text-soft)] focus:border-amber-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="studio-tagline"
                    className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-soft)]"
                  >
                    Tagline
                  </label>
                  <input
                    id="studio-tagline"
                    type="text"
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="Creator & builder behind unicon"
                    className="h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-subtle)] px-3 text-xs text-[var(--text)] placeholder:text-[var(--text-soft)] focus:border-amber-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="studio-videos"
                  className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-soft)]"
                >
                  Featured YouTube Videos / Streams (one URL or video ID per line)
                </label>
                <textarea
                  id="studio-videos"
                  rows={3}
                  value={videoListText}
                  onChange={(e) => setVideoListText(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  className="w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-subtle)] p-3 font-mono text-xs text-[var(--text)] placeholder:text-[var(--text-soft)] focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onReset()
                      onNotify?.('Reset links to defaults')
                      onClose()
                    }}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyConfig}
                    className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border)] px-3 text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text)]"
                  >
                    {copiedJson ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                        <span className="text-emerald-500">Config Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy JSON</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="submit"
                  className="inline-flex h-10 items-center gap-2 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 px-5 text-xs font-semibold text-white shadow-md shadow-amber-500/20 hover:opacity-95"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Save &amp; Preview</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
