import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import React from 'react'
import { LoginForm } from '@/components/auth/login-form'

const originalLocation = window.location

function mockLocation() {
  let hrefValue = 'http://localhost/'
  Object.defineProperty(window, 'location', {
    value: {
      ...originalLocation,
      get href() {
        return hrefValue
      },
      set href(v: string) {
        hrefValue = v
      },
      assign: vi.fn(),
      replace: vi.fn(),
    },
    writable: true,
  })
}

describe('LoginForm', () => {
  beforeEach(() => {
    mockLocation()
  })

  afterEach(() => {
    // Restore fetch between tests
    // @ts-expect-error - we reset to undefined to avoid leakage
    global.fetch = undefined
  })

  it('submits email/password and redirects on success', async () => {
    const user = userEvent.setup()

    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ success: true, user: { id: 'u1', email: 'a@b.com', username: 'ab' } }),
    })
    // @ts-expect-error - assign to global for test
    global.fetch = fetchMock

    render(<LoginForm />)

    const email = screen.getByPlaceholderText(/email/i)
    const password = screen.getByPlaceholderText(/password/i)
    const submit = screen.getByRole('button', { name: /sign in with email/i })

    await user.type(email, 'player@example.com')
    await user.type(password, 'secret123')
    await user.click(submit)

    // called with correct payload
    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledTimes(1)
    })
    const [url, opts] = fetchMock.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('/api/auth/login')
    expect(opts?.method).toBe('POST')
    const sent = JSON.parse((opts?.body as string) || '{}')
    expect(sent).toMatchObject({ email: 'player@example.com', password: 'secret123' })

    // redirected
    await waitFor(() => {
      expect(window.location.href).toBe('/dashboard')
    })
  })

  it('shows an error message on failure', async () => {
    const user = userEvent.setup()

    const fetchMock = vi.fn().mockResolvedValue({
      ok: false,
      json: async () => ({ success: false, error: 'Invalid credentials' }),
    })
    // @ts-expect-error - assign to global for test
    global.fetch = fetchMock

    render(<LoginForm />)

    await user.type(screen.getByPlaceholderText(/email/i), 'player@example.com')
    await user.type(screen.getByPlaceholderText(/password/i), 'wrongpass')
    await user.click(screen.getByRole('button', { name: /sign in with email/i }))

    await waitFor(() => {
      expect(screen.getByText(/invalid credentials/i)).toBeInTheDocument()
    })
  })
})

