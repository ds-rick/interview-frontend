import { describe, expect, it, beforeEach, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import React from 'react'
import App from '../../App'

// Mock MSW in test env
vi.mock('../../mocks/browser', () => ({
  worker: { start: vi.fn() }
}))

describe('UserSearch', () => {
  it('shows list and updates after typing', async () => {
    render(<App />)
    // initial load
    expect(await screen.findByText(/User 1/i)).toBeInTheDocument()

    const input = screen.getByLabelText(/Search users/i)
    input.focus()
    input.value = 'User 30'
    input.dispatchEvent(new Event('input', { bubbles: true }))

    await waitFor(async () => {
      expect(await screen.findByText(/User 30/i)).toBeInTheDocument()
    })
  })
})
