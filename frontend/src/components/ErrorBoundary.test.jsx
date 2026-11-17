import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, afterEach, expect, test, vi } from 'vitest'
import ErrorBoundary from './ErrorBoundary.jsx'

let shouldThrow = true
function Boom() {
  if (shouldThrow) throw new Error('kaboom')
  return <p>recovered</p>
}

// React logs the caught error to console.error by design; silence it so a
// passing run is not full of red noise.
beforeEach(() => { shouldThrow = true; vi.spyOn(console, 'error').mockImplementation(() => {}) })
afterEach(() => vi.restoreAllMocks())

test('renders children when nothing throws', () => {
  shouldThrow = false
  render(<ErrorBoundary><Boom /></ErrorBoundary>)
  expect(screen.getByText('recovered')).toBeInTheDocument()
})

test('shows the recovery UI instead of unmounting when a child throws', () => {
  render(<ErrorBoundary><Boom /></ErrorBoundary>)
  expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  expect(screen.getByText('kaboom')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: /back to listings/i })).toHaveAttribute('href', '/for-sale')
})

test('try again re-renders the children once the error is gone', async () => {
  render(<ErrorBoundary><Boom /></ErrorBoundary>)
  shouldThrow = false
  await userEvent.click(screen.getByRole('button', { name: /try again/i }))
  expect(screen.getByText('recovered')).toBeInTheDocument()
  expect(screen.queryByRole('alert')).toBeNull()
})
