import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { beforeEach, describe, expect, it } from 'vitest'
import App from '../App'

describe('unicon personal website', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.dataset.theme = 'dark'
    document.documentElement.classList.add('dark')
  })

  it('renders unicon branding, cleaned logo images, Ashwini Kumar identity, and @unicon26k YouTube channel link', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Ashwini Kumar')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('unicon')

    const heroLogo = screen.getByAltText('UNICON official metallic logo')
    expect(heroLogo).toHaveAttribute('src', `${import.meta.env.BASE_URL}unicon-logo.jpg`)

    const headerEl = screen.getByRole('banner')
    expect(headerEl.querySelector('img')).toBeNull()

    const footerEl = screen.getByRole('contentinfo')
    expect(footerEl.querySelector('img')).toBeNull()
    expect(footerEl.textContent).not.toMatch(/\b20\d{2}\b/)

    const ytLinks = screen
      .getAllByRole('link')
      .filter(
        (el) => el.getAttribute('href') === 'https://youtube.com/@unicon26k?si=tYVSAo57SiJDMa39'
      )
    expect(ytLinks.length).toBeGreaterThanOrEqual(2)
  })

  it('filters public profiles by category tabs and search query', async () => {
    render(<App />)

    const professionalTab = screen.getByRole('tab', { name: 'Professional' })
    fireEvent.click(professionalTab)

    expect(screen.getByRole('heading', { level: 3, name: 'LinkedIn' })).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.queryByRole('heading', { level: 3, name: 'GitHub' })).not.toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('tab', { name: 'All' }))
    const searchInput = screen.getByRole('searchbox', { name: /Filter public profiles/i })
    fireEvent.change(searchInput, { target: { value: 'Discord' } })

    expect(screen.getByRole('heading', { level: 3, name: 'Discord' })).toBeInTheDocument()
    await waitFor(() => {
      expect(screen.queryByRole('heading', { level: 3, name: 'LinkedIn' })).not.toBeInTheDocument()
    })
  })

  it('switches themes via the header theme radiogroup', () => {
    render(<App />)

    const lightBtn = screen.getByRole('radio', { name: 'Light theme' })
    fireEvent.click(lightBtn)

    expect(document.documentElement.dataset.theme).toBe('light')
    expect(localStorage.getItem('unicon_theme')).toBe('light')
  })

  it('opens Link Studio and activates a newly added LinkedIn profile URL', async () => {
    render(<App />)

    const addButtons = screen.getAllByRole('button', { name: /Add Link/i })
    fireEvent.click(addButtons[0])

    const linkedinInput = screen.getByLabelText('LinkedIn URL')
    fireEvent.change(linkedinInput, {
      target: { value: 'https://www.linkedin.com/in/ashwini-kumar' },
    })

    const saveBtn = screen.getByRole('button', { name: /Save & Preview/i })
    fireEvent.click(saveBtn)

    const visitLinkedIn = await screen.findByRole('link', { name: /Visit LinkedIn/i })
    expect(visitLinkedIn).toHaveAttribute('href', 'https://www.linkedin.com/in/ashwini-kumar')
  })

  it('opens Command Palette with Ctrl+K and closes on Escape', async () => {
    render(<App />)

    fireEvent.keyDown(window, { key: 'k', ctrlKey: true })
    expect(screen.getByRole('dialog', { name: /Quick navigation command palette/i })).toBeInTheDocument()

    const input = screen.getByPlaceholderText(/Jump to YouTube/i)
    fireEvent.keyDown(input, { key: 'Escape' })
    await waitFor(() => {
      expect(
        screen.queryByRole('dialog', { name: /Quick navigation command palette/i })
      ).not.toBeInTheDocument()
    })
  })

  it('closes Link Studio on Escape and renders deduplicated YouTube video embeds when added', async () => {
    render(<App />)

    fireEvent.click(screen.getByRole('button', { name: /Pin a YouTube Video URL/i }))
    expect(screen.getByRole('dialog', { name: /unicon Link Studio/i })).toBeInTheDocument()

    fireEvent.keyDown(window, { key: 'Escape' })
    await waitFor(() => {
      expect(screen.queryByRole('dialog', { name: /unicon Link Studio/i })).not.toBeInTheDocument()
    })

    fireEvent.click(screen.getByRole('button', { name: /Pin a YouTube Video URL/i }))
    const videosInput = screen.getByLabelText(/Featured YouTube Videos/i)
    fireEvent.change(videosInput, {
      target: {
        value: 'https://youtu.be/abc123XYZ00\nhttps://www.youtube.com/watch?v=abc123XYZ00',
      },
    })
    fireEvent.click(screen.getByRole('button', { name: /Save & Preview/i }))

    const iframes = await screen.findAllByTitle(/UNICON featured YouTube video/i)
    expect(iframes).toHaveLength(1)
    expect(iframes[0]).toHaveAttribute('src', 'https://www.youtube-nocookie.com/embed/abc123XYZ00')
  })
})
