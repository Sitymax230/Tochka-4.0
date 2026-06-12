'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, BarChart3 } from 'lucide-react'
import { cn } from '@/lib/utils'

// ============================================
// Poll Data Types
// ============================================

interface PollOption {
  id: string
  text: string
  votes: number
}

interface PollData {
  question: string
  options: PollOption[]
  totalVotes: number
  timeLeft: string
  multipleChoice: boolean
}

// ============================================
// Default Sample Poll
// ============================================

const SAMPLE_POLL: PollData = {
  question: 'Какую функцию Точки вы хотите видеть следующей?',
  options: [
    { id: '1', text: '🎧 Музыкальные комнаты', votes: 342 },
    { id: '2', text: '📍 Гео-квесты', votes: 256 },
    { id: '3', text: '🎨 AR-маски для камер', votes: 189 },
    { id: '4', text: '🤖 AI-ассистент', votes: 413 },
  ],
  totalVotes: 1200,
  timeLeft: '5ч 23м',
  multipleChoice: false,
}

// ============================================
// Poll Widget Component
// ============================================

interface PollWidgetProps {
  poll?: PollData
}

export function PollWidget({ poll = SAMPLE_POLL }: PollWidgetProps) {
  const [hasVoted, setHasVoted] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [animatingOption, setAnimatingOption] = useState<string | null>(null)

  const maxVotes = Math.max(...poll.options.map((o) => o.votes))

  const handleVote = (optionId: string) => {
    if (hasVoted) return

    if (poll.multipleChoice) {
      setSelectedIds((prev) => {
        const next = new Set(prev)
        if (next.has(optionId)) next.delete(optionId)
        else next.add(optionId)
        return next
      })
    } else {
      setSelectedIds(new Set([optionId]))
      setAnimatingOption(optionId)
      setTimeout(() => {
        setHasVoted(true)
        setAnimatingOption(null)
      }, 600)
    }
  }

  const handleMultiVote = () => {
    if (selectedIds.size === 0) return
    setAnimatingOption('multi')
    setTimeout(() => {
      setHasVoted(true)
      setAnimatingOption(null)
    }, 600)
  }

  const getPercentage = (votes: number) => {
    if (poll.totalVotes === 0) return 0
    return Math.round((votes / poll.totalVotes) * 100)
  }

  return (
    <div className="tochka-card p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-bold flex items-center gap-1.5">
          <BarChart3 className="size-4 text-primary" />
          Голосование
        </h3>
        <span className="text-[11px] text-muted-foreground flex items-center gap-1">
          <Clock className="size-3" />
          {poll.timeLeft}
        </span>
      </div>

      {/* Question */}
      <p className="text-sm font-medium mb-3">{poll.question}</p>

      {/* Options */}
      <div className="space-y-2">
        {poll.options.map((option) => {
          const percentage = getPercentage(option.votes)
          const isSelected = selectedIds.has(option.id)
          const isAnimating = animatingOption === option.id || (animatingOption === 'multi' && isSelected)
          const isWinner = option.votes === maxVotes

          return (
            <motion.button
              key={option.id}
              onClick={() => !hasVoted && handleVote(option.id)}
              disabled={hasVoted}
              className={cn(
                'relative w-full text-left rounded-xl overflow-hidden transition-all',
                !hasVoted && 'hover:bg-muted/50 cursor-pointer',
                hasVoted && 'cursor-default',
                isSelected && !hasVoted && 'ring-2 ring-primary'
              )}
              whileTap={!hasVoted ? { scale: 0.98 } : undefined}
            >
              {/* Background progress bar */}
              {hasVoted && (
                <motion.div
                  className={cn(
                    'absolute inset-y-0 left-0 rounded-xl',
                    isWinner ? 'bg-primary/15' : 'bg-muted/50'
                  )}
                  initial={{ width: 0 }}
                  animate={{ width: `${percentage}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
                />
              )}

              {/* Content */}
              <div className="relative z-10 flex items-center justify-between px-3 py-2.5">
                <span className="text-sm">{option.text}</span>
                <AnimatePresence>
                  {hasVoted && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 }}
                      className={cn(
                        'text-xs font-bold shrink-0 ml-2',
                        isWinner ? 'text-primary' : 'text-muted-foreground'
                      )}
                    >
                      {percentage}%
                    </motion.span>
                  )}
                </AnimatePresence>
              </div>

              {/* Ripple animation on vote */}
              {isAnimating && (
                <motion.div
                  className="absolute inset-0 bg-primary/10 rounded-xl"
                  initial={{ scale: 0, opacity: 1 }}
                  animate={{ scale: 2, opacity: 0 }}
                  transition={{ duration: 0.6 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Multi-vote submit button */}
      {poll.multipleChoice && !hasVoted && selectedIds.size > 0 && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onClick={handleMultiVote}
          className="mt-3 w-full bg-primary text-primary-foreground text-sm font-semibold py-2.5 rounded-xl hover:bg-primary/90 transition-colors"
        >
          Проголосовать ({selectedIds.size})
        </motion.button>
      )}

      {/* Footer stats */}
      <div className="flex items-center justify-between mt-3 text-[11px] text-muted-foreground">
        <span>Всего голосов: {poll.totalVotes.toLocaleString('ru-RU')}</span>
        {hasVoted && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-primary font-medium"
          >
            Вы проголосовали ✓
          </motion.span>
        )}
      </div>
    </div>
  )
}
