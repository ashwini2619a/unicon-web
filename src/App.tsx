import { MotionConfig } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { CommandPalette } from './components/CommandPalette'
import { ConnectFooter } from './components/ConnectFooter'
import { CreatorTicker } from './components/CreatorTicker'
import { HeroSection } from './components/HeroSection'
import { LinkStudioModal } from './components/LinkStudioModal'
import { Navbar } from './components/Navbar'
import { ProfilesSection } from './components/ProfilesSection'
import { ScrollProgressBar } from './components/ScrollProgressBar'
import { Toast } from './components/Toast'
import { YouTubeSection } from './components/YouTubeSection'
import type { SocialPlatformId } from './data/profile'
import { useProfileOverrides } from './hooks/useProfileOverrides'
import { useTheme } from './hooks/useTheme'

export function App() {
  const { theme, setTheme } = useTheme()
  const { profile, overrides, saveOverrides, resetOverrides } = useProfileOverrides()

  const [isPaletteOpen, setIsPaletteOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState<string | null>(null)
  const [studioState, setStudioState] = useState<{
    open: boolean
    focusPlatform?: SocialPlatformId
  }>({ open: false })

  const notify = useCallback((message: string) => {
    setToastMsg(message)
  }, [])

  useEffect(() => {
    if (!toastMsg) return
    const t = window.setTimeout(() => setToastMsg(null), 2400)
    return () => window.clearTimeout(t)
  }, [toastMsg])

  const openLinkStudio = useCallback((focusPlatform?: SocialPlatformId) => {
    setStudioState({ open: true, focusPlatform })
  }, [])

  const closeLinkStudio = useCallback(() => {
    setStudioState({ open: false })
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setStudioState((prev) => (prev.open ? { open: false } : prev))
        setIsPaletteOpen((prev) => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeProfileCount = profile.profiles.filter((item) => Boolean(item.url)).length

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <ScrollProgressBar />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-xl focus:bg-amber-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>

        <Navbar
          brandWordmark={profile.brandWordmark}
          youtubeHandle={profile.youtube.brandHandle}
          theme={theme}
          onThemeChange={setTheme}
          onOpenCommandPalette={() => setIsPaletteOpen(true)}
          onOpenLinkStudio={() => openLinkStudio()}
          activeProfileCount={activeProfileCount}
          totalProfileCount={profile.profiles.length}
        />

        <main id="main-content">
          <HeroSection
            profile={profile}
            onOpenLinkStudio={() => openLinkStudio()}
            onNotify={notify}
          />
          <CreatorTicker profile={profile} />
          <YouTubeSection
            profile={profile}
            onOpenLinkStudio={() => openLinkStudio('youtube')}
            onNotify={notify}
          />
          <ProfilesSection
            profile={profile}
            onOpenLinkStudio={openLinkStudio}
            onNotify={notify}
          />
          <AboutSection profile={profile} />
        </main>

        <ConnectFooter
          profile={profile}
          onOpenLinkStudio={() => openLinkStudio()}
          onOpenCommandPalette={() => setIsPaletteOpen(true)}
          onNotify={notify}
        />

        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          profile={profile}
          onThemeChange={setTheme}
          onOpenLinkStudio={() => openLinkStudio()}
          onNotify={notify}
        />

        <LinkStudioModal
          isOpen={studioState.open}
          focusPlatform={studioState.focusPlatform}
          profile={profile}
          overrides={overrides}
          onSave={saveOverrides}
          onReset={resetOverrides}
          onClose={closeLinkStudio}
          onNotify={notify}
        />

        <Toast message={toastMsg} />
      </div>
    </MotionConfig>
  )
}

export default App
