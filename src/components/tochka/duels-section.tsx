'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Flame, Clock, Users } from 'lucide-react'
import { cn, formatNumber } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { toast } from 'sonner'

// ============================================
// Duel Data
// ============================================

export interface Duel {
  id: string
  topic: string
  optionA: {
    id: string
    label: string
    thumbnailUrl: string
    authorName: string
    authorAvatar: string
  }
  optionB: {
    id: string
    label: string
    thumbnailUrl: string
    authorName: string
    authorAvatar: string
  }
  votesA: number
  votesB: number
  timeRemaining: string
  totalVotes: number
}

export const mockDuel: Duel = {
  id: 'duel-1',
  topic: 'Лучший закат 🌅',
  optionA: {
    id: 'da',
    label: 'Вариант А',
    thumbnailUrl: 'https://picsum.photos/seed/duel-a/400/600',
    authorName: 'Алексей П.',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
  },
  optionB: {
    id: 'db',
    label: 'Вариант Б',
    thumbnailUrl: 'https://picsum.photos/seed/duel-b/400/600',
    authorName: 'Наталья Л.',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Наталья',
  },
  votesA: 680,
  votesB: 520,
  timeRemaining: '2ч 15м',
  totalVotes: 1200,
}

// ============================================
// Duels Card Component
// ============================================

export function DuelsSection({ duel }: { duel?: Duel }) {
  const data = duel || mockDuel
  const [voted, setVoted] = useState<'a' | 'b' | null>(null)
  const [localVotesA, setLocalVotesA] = useState(data.votesA)
  const [localVotesB, setLocalVotesB] = useState(data.votesB)

  const totalVotes = localVotesA + localVotesB
  const percentA = Math.round((localVotesA / totalVotes) * 100)
  const percentB = 100 - percentA

  const handleVote = (side: 'a' | 'b') => {
    if (voted) return
    setVoted(side)
    if (side === 'a') {
      setLocalVotesA((v) => v + 1)
      toast.success('Голос за Вариант А!', { description: data.topic })
    } else {
      setLocalVotesB((v) => v + 1)
      toast.success('Голос за Вариант Б!', { description: data.topic })
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm"
    >
      {/* Header Badge */}
      <div className="relative">
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-10">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex items-center gap-1.5 bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg"
          >
            <Flame className="size-3.5" />
            Баттл
          </motion.div>
        </div>
      </div>

      {/* Topic & Timer */}
      <div className="px-4 pt-10 pb-2 text-center">
        <h3 className="font-bold text-base">{data.topic}</h3>
        <div className="flex items-center justify-center gap-1.5 mt-1 text-xs text-muted-foreground">
          <Clock className="size-3" />
          <span>Голосование: {data.timeRemaining}</span>
        </div>
      </div>

      {/* Two Options Side by Side */}
      <div className="flex gap-2 px-3">
        {/* Option A */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => handleVote('a')}
          disabled={!!voted}
          className="flex-1 relative rounded-xl overflow-hidden"
        >
          <div className="aspect-[3/4] relative">
            <img
              src={data.optionA.thumbnailUrl}
              alt={data.optionA.label}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            {/* Red accent */}
            <div className="absolute inset-0 border-2 border-red-500/50 rounded-xl" />

            {/* Label */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-white text-sm font-bold">{data.optionA.label}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Avatar className="size-5 border border-white/30">
                  <AvatarImage src={data.optionA.authorAvatar} alt={data.optionA.authorName} />
                  <AvatarFallback className="text-[8px]">{data.optionA.authorName.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <span className="text-white/80 text-[11px]">{data.optionA.authorName}</span>
              </div>
            </div>

            {/* Voted indicator */}
            {voted === 'a' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white text-lg shadow-lg"
              >
                ✓
              </motion.div>
            )}
          </div>
        </motion.button>

        {/* VS Divider */}
        <div className="flex flex-col items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center text-xs font-black">
            VS
          </div>
        </div>

        {/* Option B */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => handleVote('b')}
          disabled={!!voted}
          className="flex-1 relative rounded-xl overflow-hidden"
        >
          <div className="aspect-[3/4] relative">
            <img
              src={data.optionB.thumbnailUrl}
              alt={data.optionB.label}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            {/* Blue accent */}
            <div className="absolute inset-0 border-2 border-blue-500/50 rounded-xl" />

            {/* Label */}
            <div className="absolute bottom-0 left-0 right-0 p-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span className="text-white text-sm font-bold">{data.optionB.label}</span>
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Avatar className="size-5 border border-white/30">
                  <AvatarImage src={data.optionB.authorAvatar} alt={data.optionB.authorName} />
                  <AvatarFallback className="text-[8px]">{data.optionB.authorName.slice(0, 2)}</AvatarFallback>
                </Avatar>
                <span className="text-white/80 text-[11px]">{data.optionB.authorName}</span>
              </div>
            </div>

            {/* Voted indicator */}
            {voted === 'b' && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute top-2 right-2 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-lg shadow-lg"
              >
                ✓
              </motion.div>
            )}
          </div>
        </motion.button>
      </div>

      {/* Vote Progress Bar */}
      <div className="px-4 pt-3 pb-2">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="text-red-500 font-bold">🔴 {percentA}%</span>
          <span className="text-blue-500 font-bold">{percentB}% 🔵</span>
        </div>
        <div className="h-2 rounded-full overflow-hidden bg-accent flex">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentA}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="bg-gradient-to-r from-red-500 to-red-400 rounded-l-full"
          />
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentB}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="bg-gradient-to-l from-blue-500 to-blue-400 rounded-r-full"
          />
        </div>
      </div>

      {/* Vote Buttons */}
      {!voted && (
        <div className="flex gap-2 px-4 pb-3">
          <button
            onClick={() => handleVote('a')}
            className="flex-1 py-2.5 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            🔴 Вариант А
          </button>
          <button
            onClick={() => handleVote('b')}
            className="flex-1 py-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 text-white text-sm font-bold transition-colors flex items-center justify-center gap-1.5"
          >
            🔵 Вариант Б
          </button>
        </div>
      )}

      {/* Total Votes Footer */}
      <div className="flex items-center justify-center gap-1.5 px-4 pb-4 text-xs text-muted-foreground">
        <Users className="size-3" />
        <span>{formatNumber(totalVotes)} голосов</span>
      </div>
    </motion.div>
  )
}
