'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils-tochka'

// ============================================
// Skeleton Components
// ============================================

function shimmer() {
  return 'relative overflow-hidden before:absolute before:inset-0 before:-translate-x-full before:animate-[shimmer_2s_infinite] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent'
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-2xl border border-border bg-card p-4', className)}>
      <div className="flex items-center gap-3 mb-3">
        <div className={cn('size-10 rounded-full bg-muted', shimmer())} />
        <div className="flex-1">
          <div className={cn('h-4 w-24 rounded bg-muted mb-1.5', shimmer())} />
          <div className={cn('h-3 w-16 rounded bg-muted', shimmer())} />
        </div>
      </div>
      <div className="space-y-2 mb-3">
        <div className={cn('h-3 w-full rounded bg-muted', shimmer())} />
        <div className={cn('h-3 w-3/4 rounded bg-muted', shimmer())} />
      </div>
      <div className={cn('h-40 w-full rounded-xl bg-muted', shimmer())} />
      <div className="flex gap-3 mt-3">
        <div className={cn('h-6 w-14 rounded-full bg-muted', shimmer())} />
        <div className={cn('h-6 w-14 rounded-full bg-muted', shimmer())} />
        <div className={cn('h-6 w-14 rounded-full bg-muted', shimmer())} />
      </div>
    </div>
  )
}

export function SkeletonStory({ className }: { className?: string }) {
  return (
    <div className={cn('shrink-0 flex flex-col items-center gap-1.5', className)}>
      <div className={cn('size-16 rounded-full bg-muted', shimmer())} />
      <div className={cn('h-3 w-10 rounded bg-muted', shimmer())} />
    </div>
  )
}

export function SkeletonClip({ className }: { className?: string }) {
  return (
    <div className={cn('rounded-2xl border border-border bg-card overflow-hidden', className)}>
      <div className={cn('aspect-[9/16] w-full bg-muted', shimmer())} />
    </div>
  )
}

export function SkeletonAudio({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 p-3 rounded-xl border border-border bg-card', className)}>
      <div className={cn('size-12 rounded-xl bg-muted', shimmer())} />
      <div className="flex-1">
        <div className={cn('h-4 w-32 rounded bg-muted mb-1.5', shimmer())} />
        <div className={cn('h-3 w-20 rounded bg-muted', shimmer())} />
      </div>
      <div className={cn('size-8 rounded-full bg-muted', shimmer())} />
    </div>
  )
}

export function SkeletonMessage({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3 p-3', className)}>
      <div className={cn('size-12 rounded-full bg-muted', shimmer())} />
      <div className="flex-1">
        <div className={cn('h-4 w-24 rounded bg-muted mb-1.5', shimmer())} />
        <div className={cn('h-3 w-40 rounded bg-muted', shimmer())} />
      </div>
      <div className={cn('h-5 w-5 rounded-full bg-muted', shimmer())} />
    </div>
  )
}

export function SkeletonProfile({ className }: { className?: string }) {
  return (
    <div className={cn('', className)}>
      {/* Cover */}
      <div className={cn('h-32 w-full bg-muted', shimmer())} />
      {/* Avatar */}
      <div className="px-4 -mt-10">
        <div className={cn('size-20 rounded-full border-4 border-background bg-muted', shimmer())} />
      </div>
      {/* Info */}
      <div className="px-4 pt-2 space-y-2">
        <div className={cn('h-6 w-40 rounded bg-muted', shimmer())} />
        <div className={cn('h-4 w-24 rounded bg-muted', shimmer())} />
        <div className={cn('h-3 w-56 rounded bg-muted', shimmer())} />
      </div>
      {/* Stats */}
      <div className="flex gap-6 px-4 pt-4">
        <div className="text-center">
          <div className={cn('h-5 w-10 rounded bg-muted mb-1', shimmer())} />
          <div className={cn('h-3 w-14 rounded bg-muted', shimmer())} />
        </div>
        <div className="text-center">
          <div className={cn('h-5 w-10 rounded bg-muted mb-1', shimmer())} />
          <div className={cn('h-3 w-14 rounded bg-muted', shimmer())} />
        </div>
        <div className="text-center">
          <div className={cn('h-5 w-10 rounded bg-muted mb-1', shimmer())} />
          <div className={cn('h-3 w-14 rounded bg-muted', shimmer())} />
        </div>
      </div>
    </div>
  )
}

// ============================================
// Feed Skeleton Loader
// ============================================

export function FeedSkeleton() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-4 space-y-4 pb-4"
    >
      {/* Filter tabs skeleton */}
      <div className="flex gap-2 px-4 py-2">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={`filter-skel-${i}`} className={cn('h-8 w-16 rounded-full bg-muted', shimmer())} />
        ))}
      </div>

      {/* Stories skeleton */}
      <div className="flex gap-3 px-4 py-2 overflow-hidden">
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <SkeletonStory key={`story-skel-${i}`} />
        ))}
      </div>

      {/* Posts skeleton */}
      <div className="space-y-4">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    </motion.div>
  )
}
