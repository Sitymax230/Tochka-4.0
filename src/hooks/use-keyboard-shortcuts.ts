'use client'

import { useEffect } from 'react'
import { useAppStore, type ActiveTab } from '@/stores/app-store'

/**
 * Keyboard shortcuts for desktop mode (>= 768px).
 *
 * Ctrl+K     — Open search
 * Ctrl+1..7  — Switch sidebar tabs (Главная, Видео, Аудио, Мессенджер, Карта, Магазин, Настройки)
 * Ctrl+Enter — Send message (in chat)
 * Space      — Play/pause video (when not in a text input)
 */
export function useKeyboardShortcuts() {
  const {
    setSearchOpen,
    setActiveTab,
    setShopOpen,
    setSettingsOpen,
    isAudioPlaying,
    setIsAudioPlaying,
  } = useAppStore()

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      // Only run on desktop (>= 768px)
      if (window.innerWidth < 768) return

      const target = e.target as HTMLElement
      const isTextInput =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable

      // Ctrl+K: Open search
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault()
        setSearchOpen(true)
        return
      }

      // Ctrl+1-7: Switch tabs
      if (e.ctrlKey && e.key >= '1' && e.key <= '7') {
        e.preventDefault()
        const index = parseInt(e.key, 10) - 1
        const tabMap: Array<{ type: 'tab'; tab: ActiveTab } | { type: 'action'; action: () => void }> = [
          { type: 'tab', tab: 'home' },       // 1 — Главная
          { type: 'tab', tab: 'home' },       // 2 — Видео (goes to home feed for now)
          { type: 'tab', tab: 'home' },       // 3 — Аудио (goes to home feed for now)
          { type: 'tab', tab: 'messages' },   // 4 — Мессенджер
          { type: 'tab', tab: 'map' },        // 5 — Карта
          { type: 'action', action: () => setShopOpen(true) }, // 6 — Магазин
          { type: 'action', action: () => setSettingsOpen(true) }, // 7 — Настройки
        ]
        const entry = tabMap[index]
        if (entry) {
          if (entry.type === 'tab') {
            setActiveTab(entry.tab)
          } else {
            entry.action()
          }
        }
        return
      }

      // Ctrl+Enter: Send message (in chat)
      if (e.ctrlKey && e.key === 'Enter') {
        // This is a signal that could be consumed by the messages component
        // We dispatch a custom event so the chat input can pick it up
        const sendEvent = new CustomEvent('tochka:send-message')
        window.dispatchEvent(sendEvent)
        return
      }

      // Space: Play/pause audio (when not in text input)
      if (e.key === ' ' && !isTextInput) {
        e.preventDefault()
        setIsAudioPlaying(!isAudioPlaying)
        return
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [setSearchOpen, setActiveTab, setShopOpen, setSettingsOpen, isAudioPlaying, setIsAudioPlaying])
}
