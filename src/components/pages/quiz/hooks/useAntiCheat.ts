import { useEffect } from 'react'
import { useAttemptsAPI } from '#/lib/api/attempts'

type Props = {
  attemptId: number | null
}

export function useAntiCheat({ attemptId }: Props) {
  const attemptsAPI = useAttemptsAPI()

  // Helper function to send events to backend
  const sendEvent = async (eventType: string, data?: any) => {
    if (!attemptId) return

    const eventData = {
      type: eventType,
      timestamp: new Date().toISOString(),
      ...data,
    }

    try {
      await attemptsAPI.sendAntiCheatEvent(attemptId, JSON.stringify(eventData))
    } catch (error) {
      console.error('Failed to send anti-cheat event:', error)
    }
  }
  useEffect(() => {
    // Track copy/paste events
    const handleCopy = (_e: ClipboardEvent) => {
      const text = window.getSelection()?.toString().substring(0, 50)
      console.warn('[ANTI-CHEAT] Copy detected:', { text })
      sendEvent('copy', { text })
    }

    const handlePaste = (e: ClipboardEvent) => {
      const data = e.clipboardData?.getData('text').substring(0, 50)
      console.warn('[ANTI-CHEAT] Paste detected:', { data })
      sendEvent('paste', { data })
    }

    const handleCut = (_e: ClipboardEvent) => {
      console.warn('[ANTI-CHEAT] Cut detected')
      sendEvent('cut')
    }

    // Track visibility changes (tab switching)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        console.warn('[ANTI-CHEAT] Tab switched away')
        sendEvent('tab_switch_away')
      } else {
        console.warn('[ANTI-CHEAT] Tab switched back')
        sendEvent('tab_switch_back')
      }
    }

    // Track window focus loss
    const handleBlur = () => {
      console.warn('[ANTI-CHEAT] Window lost focus')
      sendEvent('window_blur')
    }

    const handleFocus = () => {
      console.warn('[ANTI-CHEAT] Window gained focus')
      sendEvent('window_focus')
    }

    // Add event listeners
    document.addEventListener('copy', handleCopy)
    document.addEventListener('paste', handlePaste)
    document.addEventListener('cut', handleCut)
    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('blur', handleBlur)
    window.addEventListener('focus', handleFocus)

    // Cleanup
    return () => {
      document.removeEventListener('copy', handleCopy)
      document.removeEventListener('paste', handlePaste)
      document.removeEventListener('cut', handleCut)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('blur', handleBlur)
      window.removeEventListener('focus', handleFocus)
    }
  }, [attemptId])
}
