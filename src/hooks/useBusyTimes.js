import { useCallback, useEffect, useRef, useState } from 'react'
import { BOOKING_DAYS_AHEAD } from '@/data/booking'
import { LIVE_BOOKING, fetchBusyTimes } from '@/utils/bookingApi'

const REFRESH_EVERY = 15_000 // ms: how often taken times are checked again while the visitor is choosing

/**
 * Taken times from the appointment book, kept fresh while `active` is true:
 * loads them, checks again every 15 seconds and whenever the visitor comes back to the tab.
 * Returns { busyTimes, status, refresh, retry } (retry: load again after an error, showing «loading»):
 * - busyTimes: [{ specialistId, start, end }] once loaded; null before that and in demo mode
 * - status: 'demo' | 'loading' | 'ready' | 'error' (error only if nothing could be loaded yet)
 */
export default function useBusyTimes(active) {
  const [busyTimes, setBusyTimes] = useState(null)
  const [status, setStatus] = useState(LIVE_BOOKING ? 'loading' : 'demo')
  const hasData = useRef(false)

  const refresh = useCallback(async () => {
    if (!LIVE_BOOKING) return null
    const from = new Date()
    const to = new Date(from.getTime() + (BOOKING_DAYS_AHEAD + 1) * 24 * 60 * 60 * 1000)
    try {
      const fresh = await fetchBusyTimes(from, to)
      hasData.current = true
      setBusyTimes(fresh)
      setStatus('ready')
      return fresh
    } catch {
      // A failed re-check keeps the last known times; only a failed first load is shown as an error
      if (!hasData.current) setStatus('error')
      return null
    }
  }, [])

  useEffect(() => {
    if (!LIVE_BOOKING || !active) return undefined
    // Loading from the server is exactly what effects are for; the state changes only after the answer arrives
    // oxlint-disable-next-line react/set-state-in-effect
    refresh()
    const timer = setInterval(() => {
      if (document.visibilityState === 'visible') refresh()
    }, REFRESH_EVERY)
    const onReturn = () => {
      if (document.visibilityState === 'visible') refresh()
    }
    document.addEventListener('visibilitychange', onReturn)
    window.addEventListener('focus', onReturn)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', onReturn)
      window.removeEventListener('focus', onReturn)
    }
  }, [active, refresh])

  const retry = useCallback(() => {
    setStatus('loading')
    refresh()
  }, [refresh])

  return { busyTimes, status, refresh, retry }
}
