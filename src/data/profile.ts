export type SocialCategory = 'Creator' | 'Professional' | 'Developer' | 'Social' | 'Community'

export type SocialPlatformId =
  | 'youtube'
  | 'linkedin'
  | 'github'
  | 'gitlab'
  | 'x'
  | 'instagram'
  | 'discord'
  | 'website'

export interface SocialProfile {
  id: SocialPlatformId
  platform: string
  category: SocialCategory
  handle: string
  url: string
  description: string
  badge: string
  featured?: boolean
}

export interface YouTubeChannelConfig {
  brandHandle: string
  channelTitle: string
  url: string
  canonicalUrl: string
  videosUrl: string
  streamsUrl: string
  shortsUrl: string
  nicheTag: string
  featuredStreamTitle: string
  featuredStreamSummary: string
  featuredVideoUrls: string[]
}

export interface FocusPillar {
  id: string
  tag: string
  title: string
  summary: string
}

export interface SiteProfile {
  brandName: string
  brandWordmark: string
  ownerName: string
  tagline: string
  bio: string
  locationLabel: string
  contactEmail: string
  youtube: YouTubeChannelConfig
  profiles: SocialProfile[]
  focusPillars: FocusPillar[]
}

export interface ProfileOverrides {
  tagline?: string
  bio?: string
  contactEmail?: string
  profileUrls: Partial<Record<SocialPlatformId, string>>
  profileHandles: Partial<Record<SocialPlatformId, string>>
  featuredVideoUrls: string[]
}

export const defaultProfile: SiteProfile = {
  brandName: 'unicon',
  brandWordmark: 'unicon',
  ownerName: 'Ashwini Kumar',
  tagline: 'Creator, live streamer, and builder behind unicon.',
  bio: 'Welcome to unicon — the official home for Ashwini Kumar. Jump straight into @unicon26k on YouTube for gaming sessions and live streams, and connect across every public profile as new links go live.',
  locationLabel: 'Official Creator Hub',
  contactEmail: '',
  youtube: {
    brandHandle: '@unicon26k',
    channelTitle: 'UNICON',
    url: 'https://youtube.com/@unicon26k?si=tYVSAo57SiJDMa39',
    canonicalUrl: 'https://www.youtube.com/@unicon26k',
    videosUrl: 'https://www.youtube.com/@unicon26k/videos',
    streamsUrl: 'https://www.youtube.com/@unicon26k/streams',
    shortsUrl: 'https://www.youtube.com/@unicon26k/shorts',
    nicheTag: 'Gaming & Live Streams',
    featuredStreamTitle: 'Facing the Darkness – Alan Wake LIVE Stream | UNICON',
    featuredStreamSummary:
      'Atmospheric story playthroughs, real-time commentary, and interactive live chat on the @unicon26k channel.',
    featuredVideoUrls: [],
  },
  profiles: [
    {
      id: 'youtube',
      platform: 'YouTube',
      category: 'Creator',
      handle: '@unicon26k',
      url: 'https://youtube.com/@unicon26k?si=tYVSAo57SiJDMa39',
      description: 'Primary channel for live gaming streams, playthroughs, and creator drops.',
      badge: 'Live Channel',
      featured: true,
    },
    {
      id: 'linkedin',
      platform: 'LinkedIn',
      category: 'Professional',
      handle: 'Link pending',
      url: '',
      description: 'Professional experience, background, and career updates.',
      badge: 'Professional',
      featured: true,
    },
    {
      id: 'github',
      platform: 'GitHub',
      category: 'Developer',
      handle: 'Link pending',
      url: '',
      description: 'Code repositories, open-source contributions, and technical builds.',
      badge: 'Code',
    },
    {
      id: 'x',
      platform: 'X (Twitter)',
      category: 'Social',
      handle: 'Link pending',
      url: '',
      description: 'Live stream alerts, thoughts, and quick creator updates.',
      badge: 'Updates',
    },
    {
      id: 'instagram',
      platform: 'Instagram',
      category: 'Social',
      handle: 'Link pending',
      url: '',
      description: 'Short-form clips, reels, and behind-the-scenes snapshots.',
      badge: 'Clips',
    },
    {
      id: 'discord',
      platform: 'Discord',
      category: 'Community',
      handle: 'Link pending',
      url: '',
      description: 'Community hub for viewers, co-op sessions, and stream chat.',
      badge: 'Community',
    },
  ],
  focusPillars: [
    {
      id: 'streaming',
      tag: '01 / BROADCAST',
      title: 'Live Streams & Playthroughs',
      summary:
        'Long-form story campaigns, horror playthroughs like Alan Wake, and unscripted community interaction on @unicon26k.',
    },
    {
      id: 'identity',
      tag: '02 / HUB',
      title: 'Unified Public Presence',
      summary:
        'One canonical link hub connecting YouTube, LinkedIn, developer profiles, and social channels without link-tree clutter.',
    },
    {
      id: 'modular',
      tag: '03 / READY TO EXPAND',
      title: 'Built for What Comes Next',
      summary:
        'Designed with a single typed configuration layer so new social handles, featured YouTube embeds, and contact channels plug in cleanly.',
    },
  ],
}

export function sanitizeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim()
  if (!trimmed) return null

  if (trimmed.startsWith('mailto:')) {
    const emailPart = trimmed.slice('mailto:'.length).trim()
    return emailPart.includes('@') ? `mailto:${emailPart}` : null
  }

  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
    const parsed = new URL(normalized)
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return null
    }
    return parsed.toString()
  } catch {
    return null
  }
}

export function extractYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim()
  if (!trimmed) return null

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed
  }

  try {
    const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
    const url = new URL(normalized)
    const host = url.hostname.replace(/^www\./, '').toLowerCase()

    if (host === 'youtu.be') {
      const id = url.pathname.split('/').filter(Boolean)[0] ?? ''
      return /^[a-zA-Z0-9_-]{11}$/.test(id) ? id : null
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const vParam = url.searchParams.get('v')
      if (vParam && /^[a-zA-Z0-9_-]{11}$/.test(vParam)) {
        return vParam
      }
      const segments = url.pathname.split('/').filter(Boolean)
      const markerIndex = segments.findIndex((seg) => seg === 'embed' || seg === 'shorts' || seg === 'live')
      if (markerIndex !== -1 && segments[markerIndex + 1]) {
        const candidate = segments[markerIndex + 1]
        return /^[a-zA-Z0-9_-]{11}$/.test(candidate) ? candidate : null
      }
    }
  } catch {
    return null
  }

  return null
}

export function mergeProfileWithOverrides(
  base: SiteProfile,
  overrides: ProfileOverrides | null
): SiteProfile {
  if (!overrides) return base

  const profiles = base.profiles.map((item) => {
    const customUrl = overrides.profileUrls[item.id]
    const safeUrl = customUrl !== undefined ? sanitizeExternalUrl(customUrl) ?? '' : item.url
    const customHandle = overrides.profileHandles[item.id]?.trim()
    const resolvedHandle =
      customHandle ||
      (safeUrl && item.handle === 'Link pending' ? deriveHandleFromUrl(safeUrl) : item.handle)

    return {
      ...item,
      url: safeUrl,
      handle: resolvedHandle,
    }
  })

  const validFeaturedVideos = overrides.featuredVideoUrls
    .map((v) => v.trim())
    .filter((v) => extractYouTubeVideoId(v) !== null)

  return {
    ...base,
    tagline: overrides.tagline?.trim() || base.tagline,
    bio: overrides.bio?.trim() || base.bio,
    contactEmail: overrides.contactEmail?.trim() ?? base.contactEmail,
    youtube: {
      ...base.youtube,
      featuredVideoUrls:
        validFeaturedVideos.length > 0 ? validFeaturedVideos : base.youtube.featuredVideoUrls,
    },
    profiles,
  }
}

export function deriveHandleFromUrl(urlString: string): string {
  try {
    const parsed = new URL(urlString)
    const segments = parsed.pathname.split('/').filter(Boolean)
    if (segments.length === 0) return parsed.hostname.replace(/^www\./, '')
    const last = segments[segments.length - 1]
    if (segments[0] === 'in' && segments[1]) return `/in/${segments[1]}`
    return last.startsWith('@') ? last : `@${last}`
  } catch {
    return 'Connected'
  }
}

export function generateProfilePatchSnippet(profile: SiteProfile): string {
  const configured = profile.profiles.map((p) => ({
    id: p.id,
    handle: p.handle,
    url: p.url,
  }))
  return JSON.stringify(
    {
      brandName: profile.brandName,
      ownerName: profile.ownerName,
      tagline: profile.tagline,
      contactEmail: profile.contactEmail,
      featuredVideoUrls: profile.youtube.featuredVideoUrls,
      profiles: configured,
    },
    null,
    2
  )
}
