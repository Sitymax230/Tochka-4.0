'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, Send, Plus, Bot } from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// ============================================
// Types
// ============================================

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

// ============================================
// Quick Actions Data
// ============================================

const QUICK_ACTIONS = [
  { id: 'kodex', label: 'Расскажи о Кодексе', emoji: '🏆' },
  { id: 'reward', label: 'Как получить награду?', emoji: '🎁' },
  { id: 'news', label: 'Что нового?', emoji: '📰' },
  { id: 'help', label: 'Помощь', emoji: '❓' },
]

// ============================================
// Typing Indicator Component
// ============================================

function TypingIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      className="flex items-end gap-2 mb-4"
    >
      <div className="size-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0">
        <Bot className="size-4 text-white" />
      </div>
      <div className="bg-muted rounded-2xl rounded-bl-sm px-4 py-3 max-w-[75%]">
        <div className="flex gap-1.5 items-center">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={`dot-${i}`}
              className="size-2 rounded-full bg-muted-foreground/50"
              animate={{
                y: [0, -6, 0],
                opacity: [0.4, 1, 0.4],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                delay: i * 0.15,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  )
}

// ============================================
// AI Assistant Component
// ============================================

export function AIAssistant() {
  const { aiAssistantOpen, setAiAssistantOpen } = useAppStore()
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // Focus input when opened
  useEffect(() => {
    if (aiAssistantOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [aiAssistantOpen])

  // Send message to API
  const sendMessage = useCallback(async (text: string) => {
    if (!text.trim() || isLoading) return

    const userMessage: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue('')
    setIsLoading(true)

    try {
      // Build conversation history for API
      const history = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }))

      const res = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: history,
          prompt: text.trim(),
        }),
      })

      const data = await res.json()

      const assistantMessage: ChatMessage = {
        id: `msg-${Date.now()}-ai`,
        role: 'assistant',
        content: data.response || data.error || 'Не удалось получить ответ. 😔',
        timestamp: Date.now(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch {
      const errorMessage: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        role: 'assistant',
        content: 'Произошла ошибка при подключении. Проверьте интернет и попробуйте снова. 😔',
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }, [messages, isLoading])

  // Handle quick action
  const handleQuickAction = useCallback((actionId: string) => {
    const actionMap: Record<string, string> = {
      kodex: 'Расскажи мне о системе Кодекс в Точке',
      reward: 'Как я могу получить награду в Точке?',
      news: 'Что нового в Точке 4.0?',
      help: 'Помоги мне разобраться в приложении Точка',
    }
    const prompt = actionMap[actionId]
    if (prompt) {
      sendMessage(prompt)
    }
  }, [sendMessage])

  // Handle form submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendMessage(inputValue)
  }

  // New chat
  const handleNewChat = () => {
    setMessages([])
    setInputValue('')
    setIsLoading(false)
    setTimeout(() => inputRef.current?.focus(), 300)
  }

  // Close
  const handleClose = () => {
    setAiAssistantOpen(false)
  }

  const showWelcome = messages.length === 0 && !isLoading

  return (
    <AnimatePresence>
      {aiAssistantOpen && (
        <motion.div
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="fixed inset-0 z-[60] bg-background flex flex-col"
        >
          {/* Header */}
          <div className="safe-area-top">
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-background/95 backdrop-blur-sm">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="size-9"
                >
                  <ChevronLeft className="size-5" />
                </Button>
                <div className="flex items-center gap-2">
                  <div className="size-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                    <Bot className="size-4 text-white" />
                  </div>
                  <div>
                    <h1 className="text-base font-semibold">🤖 ИИ-Ассистент</h1>
                    <p className="text-[11px] text-muted-foreground">Точка 4.0</p>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleNewChat}
                className="size-9"
                title="Новый чат"
              >
                <Plus className="size-5" />
              </Button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4">
            {showWelcome && (
              <div className="flex flex-col items-center justify-center h-full">
                {/* Welcome Section */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="text-center mb-8"
                >
                  <div className="size-16 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <Bot className="size-8 text-white" />
                  </div>
                  <h2 className="text-xl font-bold mb-2">ИИ-Ассистент Точки</h2>
                  <p className="text-sm text-muted-foreground max-w-[260px] mx-auto leading-relaxed">
                    Привет! 👋 Я ИИ-ассистент Точки. Чем могу помочь?
                  </p>
                </motion.div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 gap-2.5 w-full max-w-[320px]">
                  {QUICK_ACTIONS.map((action, idx) => (
                    <motion.button
                      key={action.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 + idx * 0.08, duration: 0.3 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleQuickAction(action.id)}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-xl border border-border bg-card hover:bg-accent/50 transition-colors text-left"
                    >
                      <span className="text-lg">{action.emoji}</span>
                      <span className="text-xs font-medium text-foreground leading-tight">
                        {action.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {!showWelcome && (
              <div className="space-y-1">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={msg.id}
                    initial={{
                      opacity: 0,
                      x: msg.role === 'user' ? 20 : -20,
                      y: 5,
                    }}
                    animate={{ opacity: 1, x: 0, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.02 * idx }}
                    className={cn(
                      'flex items-end gap-2 mb-3',
                      msg.role === 'user' ? 'justify-end' : 'justify-start'
                    )}
                  >
                    {/* AI Avatar */}
                    {msg.role === 'assistant' && (
                      <div className="size-7 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shrink-0">
                        <Bot className="size-3.5 text-white" />
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={cn(
                        'max-w-[78%] px-3.5 py-2.5 text-sm leading-relaxed',
                        msg.role === 'user'
                          ? 'bg-gradient-to-br from-violet-500 to-purple-600 text-white rounded-2xl rounded-br-sm shadow-md'
                          : 'bg-muted text-foreground rounded-2xl rounded-bl-sm'
                      )}
                    >
                      <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                      <p
                        className={cn(
                          'text-[10px] mt-1',
                          msg.role === 'user'
                            ? 'text-white/60'
                            : 'text-muted-foreground/60'
                        )}
                      >
                        {new Date(msg.timestamp).toLocaleTimeString('ru-RU', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isLoading && <TypingIndicator />}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Quick Actions when chat has messages */}
          {messages.length > 0 && !isLoading && (
            <div className="px-4 pb-2">
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {QUICK_ACTIONS.map((action) => (
                  <button
                    key={action.id}
                    onClick={() => handleQuickAction(action.id)}
                    className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border bg-card hover:bg-accent/50 transition-colors text-xs font-medium"
                  >
                    <span>{action.emoji}</span>
                    <span>{action.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="safe-area-bottom border-t border-border bg-background/95 backdrop-blur-sm">
            <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Напишите сообщение..."
                disabled={isLoading}
                className="flex-1 bg-muted rounded-full px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-violet-500/50 placeholder:text-muted-foreground/60 disabled:opacity-50 transition-all"
              />
              <Button
                type="submit"
                size="icon"
                disabled={!inputValue.trim() || isLoading}
                className="size-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-md disabled:opacity-40 transition-all"
              >
                <Send className="size-4" />
              </Button>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
