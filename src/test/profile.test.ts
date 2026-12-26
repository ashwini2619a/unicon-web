import { describe, expect, it } from 'vitest'
import {
  defaultProfile,
  extractYouTubeVideoId,
  mergeProfileWithOverrides,
  sanitizeExternalUrl,
} from '../data/profile'

describe('profile utilities', () => {
  it('validates safe external and mailto URLs and blocks unsafe schemes', () => {
    expect(sanitizeExternalUrl('https://linkedin.com/in/ashwini')).toBe(
      'https://linkedin.com/in/ashwini'
    )
    expect(sanitizeExternalUrl('github.com/unicon')).toBe('https://github.com/unicon')
    expect(sanitizeExternalUrl('mailto:ashwini@example.com')).toBe('mailto:ashwini@example.com')
    expect(sanitizeExternalUrl('javascript:alert(1)')).toBeNull()
    expect(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>')).toBeNull()
    expect(sanitizeExternalUrl('')).toBeNull()
  })

  it('extracts YouTube video IDs from watch, share, shorts, and live URLs', () => {
    expect(extractYouTubeVideoId('https://www.youtube.com/watch?v=dQw4w9WgXcQ')).toBe(
      'dQw4w9WgXcQ'
    )
    expect(extractYouTubeVideoId('https://youtu.be/dQw4w9WgXcQ?si=test')).toBe('dQw4w9WgXcQ')
    expect(extractYouTubeVideoId('https://www.youtube.com/live/abc123XYZ00')).toBe('abc123XYZ00')
    expect(extractYouTubeVideoId('https://www.youtube.com/shorts/abc123XYZ00')).toBe('abc123XYZ00')
    expect(extractYouTubeVideoId('abc123XYZ00')).toBe('abc123XYZ00')
    expect(extractYouTubeVideoId('not-a-valid-id')).toBeNull()
  })

  it('merges profile overrides cleanly without mutating defaults', () => {
    const merged = mergeProfileWithOverrides(defaultProfile, {
      contactEmail: 'ashwini@unicon.dev',
      profileUrls: {
        linkedin: 'https://www.linkedin.com/in/ashwini-kumar',
      },
      profileHandles: {},
      featuredVideoUrls: ['https://youtu.be/abc123XYZ00'],
    })

    const linkedin = merged.profiles.find((p) => p.id === 'linkedin')
    expect(linkedin?.url).toBe('https://www.linkedin.com/in/ashwini-kumar')
    expect(linkedin?.handle).toBe('/in/ashwini-kumar')
    expect(merged.contactEmail).toBe('ashwini@unicon.dev')
    expect(merged.youtube.featuredVideoUrls).toEqual(['https://youtu.be/abc123XYZ00'])
    expect(defaultProfile.profiles.find((p) => p.id === 'linkedin')?.url).toBe('')
  })
})
