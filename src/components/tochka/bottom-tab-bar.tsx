'use client'

import { Home, Map, Plus, MessageCircle, User } from 'lucide-react'
import { useAppStore, type ActiveTab } from '@/stores/app-store'
import { cn } from '@/lib/utils'

const tabs: { id: ActiveTab; label: string; icon: React.ElementType }[] = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'map', label: 'Карта', icon: Map },
  { id: 'create', label: 'Создать', icon: Plus },
  { id: 'messages', label: 'Сообщения', icon: MessageCircle },
  { id: 'profile', label: 'Профиль', icon: User },
]

export function BottomTabBar() {
  const { activeTab, setActiveTab, setCreateModalOpen, unreadMessages, setActiveChatId } = useAppStore()

  return (
    <div className="bottom-tab-bar">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id
        const isCreate = tab.id === 'create'

        if (isCreate) {
          return (
            <button
              key={tab.id}
              onClick={() => setCreateModalOpen(true)}
              className="flex flex-col items-center justify-center gap-1 -mt-4"
              aria-label={tab.label}
            >
              <div className="bottom-tab-create">
                <Plus className="size-6" />
              </div>
              <span className="text-[10px] font-medium text-muted-foreground">
                {tab.label}
              </span>
            </button>
          )
        }

        return (
          <button
            key={tab.id}
            onClick={() => { setActiveTab(tab.id); if (tab.id !== 'messages') setActiveChatId(null); }}
            className={cn('bottom-tab-item', isActive && 'active')}
            aria-label={tab.label}
          >
            <div className="relative">
              <tab.icon className="size-5" />
              {tab.id === 'messages' && unreadMessages > 0 && (
                <span className="notification-badge">
                  {unreadMessages > 99 ? '99+' : unreadMessages}
                </span>
              )}
            </div>
            <span>{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
