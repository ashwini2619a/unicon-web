import { useCallback, useMemo, useState } from 'react'
import {
  defaultProfile,
  mergeProfileWithOverrides,
  type ProfileOverrides,
  type SiteProfile,
} from '../data/profile'

const STORAGE_KEY = 'unicon_profile_overrides_v1'

const emptyOverrides: ProfileOverrides = {
  profileUrls: {},
  profileHandles: {},
  featuredVideoUrls: [],
}

function readStoredOverrides(): ProfileOverrides {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyOverrides
    const parsed = JSON.parse(raw) as Partial<ProfileOverrides>
    return {
      tagline: typeof parsed.tagline === 'string' ? parsed.tagline : undefined,
      bio: typeof parsed.bio === 'string' ? parsed.bio : undefined,
      contactEmail: typeof parsed.contactEmail === 'string' ? parsed.contactEmail : undefined,
      profileUrls: parsed.profileUrls ?? {},
      profileHandles: parsed.profileHandles ?? {},
      featuredVideoUrls: Array.isArray(parsed.featuredVideoUrls) ? parsed.featuredVideoUrls : [],
    }
  } catch {
    return emptyOverrides
  }
}

export function useProfileOverrides() {
  const [overrides, setOverrides] = useState<ProfileOverrides>(() => readStoredOverrides())

  const profile: SiteProfile = useMemo(
    () => mergeProfileWithOverrides(defaultProfile, overrides),
    [overrides]
  )

  const saveOverrides = useCallback((next: ProfileOverrides) => {
    setOverrides(next)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage write failures
    }
  }, [])

  const resetOverrides = useCallback(() => {
    setOverrides(emptyOverrides)
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage remove failures
    }
  }, [])

  const hasCustomOverrides = useMemo(() => {
    const urlCount = Object.values(overrides.profileUrls).filter(Boolean).length
    return Boolean(
      urlCount > 0 ||
        overrides.tagline ||
        overrides.bio ||
        overrides.contactEmail ||
        overrides.featuredVideoUrls.length > 0
    )
  }, [overrides])

  return {
    profile,
    overrides,
    hasCustomOverrides,
    saveOverrides,
    resetOverrides,
  }
}
