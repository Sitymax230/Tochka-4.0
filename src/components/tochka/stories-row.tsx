'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { useAppStore } from '@/stores/app-store'
import { getStoriesWithUsers } from '@/lib/mock-data'
import { cn } from '@/lib/utils-tochka'

export function StoriesRow() {
  const currentUser = useAppStore((s) => s.currentUser)
  const { setStoryViewerOpen, setStoryViewerIndex, closeAllOverlays } = useAppStore()
  const storiesWithUsers = getStoriesWithUsers()
  const [myStoryPosted] = useState(false) // mock: current user hasn't posted a story
  const scrollRef = useRef<HTMLDivElement>(null)

  // Separate current user's story from others
  const myStory = storiesWithUsers.find((s) => s.userId === currentUser.id)
  const otherStories = storiesWithUsers.filter((s) => s.userId !== currentUser.id)

  const handleStoryClick = (storyIndex: number) => {
    closeAllOverlays()
    setStoryViewerIndex(storyIndex)
    setStoryViewerOpen(true)
  }

  return (
    <div className="px-4 pt-2 pb-2">
      <div ref={scrollRef} className="flex gap-3 overflow-x-auto no-scrollbar py-1 scroll-snap-x">
        {/* My Story item */}
        <motion.button
          onClick={() => {
            const myIndex = storiesWithUsers.findIndex((s) => s.userId === currentUser.id)
            if (myIndex >= 0) {
              handleStoryClick(myIndex)
            }
          }}
          className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group story-bounce"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        >
          <div className="relative">
            <div
              className={cn(
                myStoryPosted ? 'story-ring-gradient' : 'story-ring-unseen'
              )}
            >
              <div className="story-ring-inner">
                <Avatar className="size-14">
                  <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                  <AvatarFallback>{currentUser.name.slice(0, 2)}</AvatarFallback>
                </Avatar>
              </div>
            </div>
            {/* Plus icon overlay - pulsing animation */}
            {!myStoryPosted && (
              <motion.div
                className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-2 border-background"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Plus className="size-3 text-primary-foreground" strokeWidth={3} />
              </motion.div>
            )}
          </div>
          <span className="text-[11px] text-muted-foreground truncate max-w-[72px] text-center leading-tight">
            Сторис
          </span>
        </motion.button>

        {/* Other stories */}
        {otherStories.map((story, idx) => {
          const globalIndex = storiesWithUsers.findIndex((s) => s.id === story.id)
          return (
            <motion.button
              key={story.id}
              onClick={() => handleStoryClick(globalIndex)}
              className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group story-bounce"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20, delay: idx * 0.02 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className={cn(story.viewed ? 'story-ring-seen' : 'story-ring-unseen')}>
                <div className="story-ring-inner">
                  <Avatar
                    className={cn(
                      'size-14 transition-all duration-300',
                      story.viewed && 'opacity-50 grayscale-[30%]'
                    )}
                  >
                    <AvatarImage src={story.user.avatar} alt={story.user.name} />
                    <AvatarFallback>{story.user.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <span
                className={cn(
                  'text-[11px] truncate max-w-[72px] text-center leading-tight transition-colors duration-200',
                  story.viewed ? 'text-muted-foreground/40' : 'text-muted-foreground font-medium'
                )}
              >
                {story.user.name.split(' ')[0]}
              </span>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
