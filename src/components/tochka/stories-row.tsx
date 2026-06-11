'use client'

import { useState } from 'react'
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
      <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
        {/* My Story item */}
        <button
          onClick={() => {
            const myIndex = storiesWithUsers.findIndex((s) => s.userId === currentUser.id)
            if (myIndex >= 0) {
              handleStoryClick(myIndex)
            }
          }}
          className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
        >
          <div className="relative">
            <div
              className={cn(
                myStoryPosted ? 'story-ring-animated' : 'story-ring-viewed'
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
              <div className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center border-2 border-background plus-pulse">
                <Plus className="size-3 text-primary-foreground" strokeWidth={3} />
              </div>
            )}
          </div>
          <span className="text-[11px] text-muted-foreground truncate max-w-[64px] text-center leading-tight">
            Моя сторис
          </span>
        </button>

        {/* Other stories */}
        {otherStories.map((story) => {
          const globalIndex = storiesWithUsers.findIndex((s) => s.id === story.id)
          return (
            <button
              key={story.id}
              onClick={() => handleStoryClick(globalIndex)}
              className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer group"
            >
              <div className={story.viewed ? 'story-ring-viewed' : 'story-ring-animated'}>
                <div className="story-ring-inner">
                  <Avatar
                    className={cn(
                      'size-14 transition-opacity',
                      story.viewed && 'opacity-60'
                    )}
                  >
                    <AvatarImage src={story.user.avatar} alt={story.user.name} />
                    <AvatarFallback>{story.user.name.slice(0, 2)}</AvatarFallback>
                  </Avatar>
                </div>
              </div>
              <span
                className={cn(
                  'text-[11px] truncate max-w-[64px] text-center leading-tight',
                  story.viewed ? 'text-muted-foreground/50' : 'text-muted-foreground'
                )}
              >
                {story.user.name.split(' ')[0]}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
