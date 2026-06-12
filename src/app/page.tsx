'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/stores/app-store'
import { SideMenu } from '@/components/tochka/side-menu'
import { AppHeader } from '@/components/tochka/app-header'
import { BottomTabBar } from '@/components/tochka/bottom-tab-bar'
import { AudioMiniPlayer } from '@/components/tochka/audio-mini-player'
import { AudioFullPlayer } from '@/components/tochka/audio-full-player'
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
import { BusinessScreen } from '@/components/tochka/business-screen'
import { RoomsScreen } from '@/components/tochka/rooms-screen'
import { KodexScreen } from '@/components/tochka/kodex-screen'
import { WalletScreen } from '@/components/tochka/wallet-screen'
import { VolunteerScreen } from '@/components/tochka/volunteer-screen'
import { PostDetail } from '@/components/tochka/post-detail'
import { StoryViewer } from '@/components/tochka/story-viewer'
import { OnboardingScreen } from '@/components/tochka/onboarding-screen'
import { UserProfileView } from '@/components/tochka/user-profile-view'
import { SettingsScreen } from '@/components/tochka/settings-screen'
import { EventsScreen } from '@/components/tochka/events-screen'
import { AchievementsScreen } from '@/components/tochka/achievements-screen'
import { TrendingScreen } from '@/components/tochka/trending-screen'
import { DailyCheckInScreen } from '@/components/tochka/daily-checkin-screen'
import { BookmarksScreen } from '@/components/tochka/bookmarks-screen'
import { FriendsScreen } from '@/components/tochka/friends-screen'
import { QRProfileScreen } from '@/components/tochka/qr-profile-screen'
import { GameCenter } from '@/components/tochka/game-center'
import { MoodStatus } from '@/components/tochka/mood-status'
import { DiscoverScreen } from '@/components/tochka/discover-screen'
import { AIAssistant } from '@/components/tochka/ai-assistant'
import { BeaconScreen } from '@/components/tochka/beacon-screen'
import { CommunitiesScreen } from '@/components/tochka/communities-screen'
import { SubscriptionsScreen } from '@/components/tochka/subscriptions-screen'
import { MentorshipScreen } from '@/components/tochka/mentorship-screen'
import { DistrictFeedScreen } from '@/components/tochka/district-feed-screen'

// Splash Screen Component
function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {/* Logo circle with gradient */}
      <motion.div
        className="relative"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
      >
        <div className="w-24 h-24 rounded-full tochka-gradient flex items-center justify-center shadow-2xl">
          <motion.div
            className="w-20 h-20 rounded-full bg-background flex items-center justify-center"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <span className="tochka-gradient-text text-3xl font-black">Т</span>
          </motion.div>
        </div>
        {/* Outer glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, #6C5CE7, #a29bfe, #fd79a8, #6C5CE7)',
          }}
          initial={{ opacity: 0.3, scale: 1.2 }}
          animate={{ opacity: [0.3, 0.6, 0.3], scale: [1.2, 1.3, 1.2] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* App name */}
      <motion.h1
        className="text-3xl font-black mt-6 tochka-gradient-text"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
      >
        Точка
      </motion.h1>

      {/* Tagline */}
      <motion.p
        className="text-sm text-muted-foreground mt-2 text-center px-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
      >
        Весь интернет. Все люди. Одна Точка
      </motion.p>

      {/* Loading indicator */}
      <motion.div
        className="mt-8 flex gap-1.5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`splash-dot-${i}`}
            className="w-2 h-2 rounded-full bg-primary"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.2,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}

export default function Home() {
  const { activeTab, audioPlayerOpen, storyViewerOpen } = useAppStore()
  const [showSplash, setShowSplash] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 1500)
    return () => clearTimeout(timer)
  }, [])

  const bottomPadding = audioPlayerOpen ? 120 : 64

  return (
    <div className="min-h-screen flex flex-col bg-background ambient-gradient">
      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && <SplashScreen />}
      </AnimatePresence>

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

      {/* Business Overlay */}
      <BusinessScreen />

      {/* Rooms Overlay */}
      <RoomsScreen />

      {/* Kodex Overlay */}
      <KodexScreen />

      {/* Wallet Overlay */}
      <WalletScreen />

      {/* Volunteer Overlay */}
      <VolunteerScreen />

      {/* Post Detail Overlay */}
      <PostDetail />

      {/* Story Viewer (full-screen overlay) */}
      <StoryViewer key={storyViewerOpen ? 'open' : 'closed'} />

      {/* User Profile View (full-screen overlay) */}
      <UserProfileView />

      {/* Settings Screen (full-screen overlay) */}
      <SettingsScreen />

      {/* Events Screen (full-screen overlay) */}
      <EventsScreen />

      {/* Achievements Screen (full-screen overlay) */}
      <AchievementsScreen />

      {/* Trending Screen (full-screen overlay) */}
      <TrendingScreen />

      {/* Daily Check-in Screen (full-screen overlay) */}
      <DailyCheckInScreen />

      {/* Bookmarks Screen (full-screen overlay) */}
      <BookmarksScreen />

      {/* Friends Screen (full-screen overlay) */}
      <FriendsScreen />

      {/* QR Profile Screen (modal overlay) */}
      <QRProfileScreen />

      {/* Game Center (full-screen overlay) */}
      <GameCenter />

      {/* Mood Status (full-screen overlay) */}
      <MoodStatus />

      {/* Discover Screen (full-screen overlay) */}
      <DiscoverScreen />

      {/* AI Assistant (full-screen overlay) */}
      <AIAssistant />

      {/* Beacon Screen (full-screen overlay) */}
      <BeaconScreen />

      {/* Communities Screen (full-screen overlay) */}
      <CommunitiesScreen />

      {/* Subscriptions Screen (full-screen overlay) */}
      <SubscriptionsScreen />

      {/* Mentorship Screen (full-screen overlay) */}
      <MentorshipScreen />

      {/* District Feed Screen (full-screen overlay) */}
      <DistrictFeedScreen />

      {/* Onboarding Screen (full-screen overlay, shown on first visit) */}
      <OnboardingScreen />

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

      {/* Full-Screen Audio Player */}
      <AudioFullPlayer />

      {/* Bottom Tab Bar */}
      <BottomTabBar />
    </div>
  )
}
