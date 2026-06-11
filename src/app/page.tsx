'use client'

import { useAppStore } from '@/stores/app-store'
import { SideMenu } from '@/components/tochka/side-menu'
import { AppHeader } from '@/components/tochka/app-header'
import { BottomTabBar } from '@/components/tochka/bottom-tab-bar'
import { AudioMiniPlayer } from '@/components/tochka/audio-mini-player'
import { HomeFeed } from '@/components/tochka/home-feed'
import { MapScreen } from '@/components/tochka/map-screen'
import { CreateContentScreen } from '@/components/tochka/create-content'
import { CreativeStudio } from '@/components/tochka/creative-studio'
import { MessagesScreen } from '@/components/tochka/messages-screen'
import { ProfileScreen } from '@/components/tochka/profile-screen'
import { SearchScreen } from '@/components/tochka/search-screen'
import { NotificationsScreen } from '@/components/tochka/notifications-screen'
import { ShopScreen } from '@/components/tochka/shop-screen'
import { AdminPanel } from '@/components/tochka/admin-panel'

export default function Home() {
  const { activeTab, audioPlayerOpen } = useAppStore()

  const bottomPadding = audioPlayerOpen ? 120 : 64

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Side Menu */}
      <SideMenu />

      {/* Create Content Modal (overlay, always mounted) */}
      <CreateContentScreen />

      {/* Creative Studio Modal (overlay, always mounted) */}
      <CreativeStudio />

      {/* Search Overlay */}
      <SearchScreen />

      {/* Notifications Overlay */}
      <NotificationsScreen />

      {/* Shop Overlay */}
      <ShopScreen />

      {/* Admin Panel Overlay */}
      <AdminPanel />

      {/* App Header - shown on Home tab */}
      {activeTab === 'home' && <AppHeader />}

      {/* Main Content Area */}
      <main
        className="flex-1"
        style={{ paddingBottom: bottomPadding }}
      >
        {activeTab === 'home' && <HomeFeed />}
        {activeTab === 'map' && (
          <div className="h-[calc(100vh-64px)]">
            <MapScreen />
          </div>
        )}
        {activeTab === 'messages' && (
          <div className="h-[calc(100vh-64px)]">
            <MessagesScreen />
          </div>
        )}
        {activeTab === 'profile' && <ProfileScreen />}
      </main>

      {/* Mini Audio Player */}
      <AudioMiniPlayer />

      {/* Bottom Tab Bar */}
      <BottomTabBar />
    </div>
  )
}
