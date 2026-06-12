'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '@/stores/app-store'
import { useKeyboardShortcuts } from '@/hooks/use-keyboard-shortcuts'
import { SideMenu } from '@/components/tochka/side-menu'
import { DesktopSidebar } from '@/components/tochka/desktop-sidebar'
import { DesktopHeader } from '@/components/tochka/desktop-header'
import { DesktopRightPanel } from '@/components/tochka/desktop-right-panel'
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
import { AuthScreen } from '@/components/tochka/auth-screen'
import { VideoPlayer } from '@/components/tochka/video-player'
import { PlaylistView } from '@/components/tochka/playlist-view'
import { VideoUpload } from '@/components/tochka/video-upload'
import { UserSubscriptions } from '@/components/tochka/user-subscriptions'
import { NetworkStatus } from '@/components/tochka/network-status'
import { ParentalControlScreen } from '@/components/tochka/parental-control'

// Splash Screen Component — Pixel-perfect spec: #6C5CE7 bg, 140pt logo, white tagline, pulsing dots
function SplashScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
      style={{ background: '#6C5CE7' }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Logo — 140pt (w-35 h-35 ≈ 140px) centered */}
      <motion.div
        className="relative flex items-center justify-center"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1], delay: 0.1 }}
      >
        <div className="w-[140px] h-[140px] rounded-full flex items-center justify-center shadow-2xl"
          style={{ background: 'rgba(255,255,255,0.15)' }}
        >
          <motion.div
            className="w-[110px] h-[110px] rounded-full flex items-center justify-center"
            style={{ background: 'rgba(255,255,255,0.2)' }}
            initial={{ scale: 0.7 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <span className="text-white text-6xl font-black select-none">Т</span>
          </motion.div>
        </div>
        {/* Animated glow ring around logo */}
        <motion.div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{
            background: 'conic-gradient(from 0deg, rgba(255,255,255,0.4), rgba(162,155,254,0.6), rgba(253,121,168,0.4), rgba(255,255,255,0.4))',
          }}
          initial={{ opacity: 0.2, scale: 1.15 }}
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [1.15, 1.25, 1.15] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>

      {/* Tagline — 16pt Regular, white with 0.9 opacity, 24pt top margin */}
      <motion.p
        className="text-[16px] leading-6 font-normal text-center px-8 mt-6"
        style={{ color: 'rgba(255, 255, 255, 0.9)' }}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
      >
        Весь интернет. Все люди. Одна Точка.
      </motion.p>

      {/* Loading indicator — 3 white dots, 6pt diameter, pulsing animation */}
      <motion.div
        className="mt-10 flex gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        {[0, 1, 2].map((i) => (
          <motion.div
            key={`splash-dot-${i}`}
            className="w-[6px] h-[6px] rounded-full bg-white"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.25,
              ease: 'easeInOut',
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}

export default function Home() {
  const { activeTab, audioPlayerOpen, storyViewerOpen, authState, currentUserId, loginUser, activeChatId, rightPanelOpen } = useAppStore()
  const [showSplash, setShowSplash] = useState(true)

  // Initialize keyboard shortcuts for desktop
  useKeyboardShortcuts()

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false)
    }, 2500)
    return () => clearTimeout(timer)
  }, [])

  // After splash, restore session or transition to auth
  useEffect(() => {
    if (!showSplash) {
      if (currentUserId && authState !== 'authenticated') {
        // Try to restore session from localStorage
        loginUser(currentUserId)
      } else if (authState === 'unauthenticated') {
        useAppStore.getState().setAuthState('phone')
      }
    }
  }, [showSplash, authState, currentUserId, loginUser])

  // Bottom padding for mobile: 80px when tab bar is visible, more when audio player is open
  const mobileBottomPadding = audioPlayerOpen ? 140 : 80

  return (
    <div className="min-h-screen flex bg-background ambient-gradient">
      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && <SplashScreen />}
      </AnimatePresence>

      {/* Auth Screen - full-screen overlay when not authenticated */}
      <AnimatePresence>
        {!showSplash && authState !== 'authenticated' && <AuthScreen />}
      </AnimatePresence>

      {/* ===== OVERLAYS (rendered globally, work on both mobile & desktop) ===== */}

      {/* Side Menu */}
      <SideMenu />

      {/* Create Content Modal */}
      <CreateContentScreen />

      {/* Creative Studio Modal */}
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

      {/* Story Viewer */}
      <StoryViewer key={storyViewerOpen ? 'open' : 'closed'} />

      {/* User Profile View */}
      <UserProfileView />

      {/* Settings Screen */}
      <SettingsScreen />

      {/* Events Screen */}
      <EventsScreen />

      {/* Achievements Screen */}
      <AchievementsScreen />

      {/* Trending Screen */}
      <TrendingScreen />

      {/* Daily Check-in Screen */}
      <DailyCheckInScreen />

      {/* Bookmarks Screen */}
      <BookmarksScreen />

      {/* Friends Screen */}
      <FriendsScreen />

      {/* QR Profile Screen */}
      <QRProfileScreen />

      {/* Game Center */}
      <GameCenter />

      {/* Mood Status */}
      <MoodStatus />

      {/* Discover Screen */}
      <DiscoverScreen />

      {/* AI Assistant */}
      <AIAssistant />

      {/* Beacon Screen */}
      <BeaconScreen />

      {/* Communities Screen */}
      <CommunitiesScreen />

      {/* Subscriptions Screen */}
      <SubscriptionsScreen />

      {/* Mentorship Screen */}
      <MentorshipScreen />

      {/* District Feed Screen */}
      <DistrictFeedScreen />

      {/* Video Player */}
      <VideoPlayer />

      {/* Playlist View */}
      <PlaylistView />

      {/* Video Upload */}
      <VideoUpload />

      {/* User Subscriptions */}
      <UserSubscriptions />

      {/* Onboarding Screen */}
      <OnboardingScreen />

      {/* Parental Control Screen */}
      <ParentalControlScreen />

      {/* ===== LAYOUT: Desktop Sidebar | Main Content | Right Panel ===== */}

      {/* Desktop Sidebar — visible on md+ (>= 768px) */}
      <DesktopSidebar />

      {/* Main Content Area (mobile + desktop) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Network Status Banner */}
        <NetworkStatus />

        {/* Desktop Header — shown on desktop (md+), at top of main content */}
        <div className="hidden md:block">
          <DesktopHeader />
        </div>

        {/* Mobile App Header — shown on mobile only, for Home tab */}
        <div className="md:hidden">
          {activeTab === 'home' && <AppHeader />}
        </div>

        {/* Main Content */}
        <main
          className="flex-1 md:pb-0"
          style={{ paddingBottom: mobileBottomPadding }}
        >
          {activeTab === 'home' && <HomeFeed />}
          {activeTab === 'map' && (
            <div className="h-[calc(100vh-80px)] md:h-[calc(100vh-56px)]">
              <MapScreen />
            </div>
          )}
          {activeTab === 'messages' && (
            <div className="h-[calc(100vh-80px)] md:h-[calc(100vh-56px)]">
              <MessagesScreen />
            </div>
          )}
          {activeTab === 'profile' && (
            <div className="md:h-[calc(100vh-56px)] md:overflow-y-auto">
              <ProfileScreen />
            </div>
          )}
        </main>

        {/* Mini Audio Player */}
        <AudioMiniPlayer />

        {/* Full-Screen Audio Player */}
        <AudioFullPlayer />

        {/* Bottom Tab Bar — mobile only */}
        <div className="md:hidden">
          <BottomTabBar />
        </div>
      </div>

      {/* Desktop Right Panel — visible on md+ when a chat or profile is open */}
      <div className="hidden md:block">
        <DesktopRightPanel />
      </div>
    </div>
  )
}
