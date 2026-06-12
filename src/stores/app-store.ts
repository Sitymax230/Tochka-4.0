import { create } from 'zustand';
import { getKodexLevelName, parseBadges } from '@/lib/utils-tochka';

export type ActiveTab = 'home' | 'map' | 'create' | 'messages' | 'profile';
export type FeedFilter = 'all' | 'posts' | 'clips' | 'video' | 'audio' | 'subscriptions' | 'district';
export type ThemeMode = 'light' | 'dark' | 'auto';
export type AuthState = 'unauthenticated' | 'phone' | 'code' | 'profile' | 'authenticated';

interface UserSubscriptionState {
  plan: string;
  planId: string;
  status: 'active' | 'trial' | 'cancelled';
  trialEndsAt: string | null;
  nextBilling: string | null;
  startedAt: string;
}

interface MapFilters {
  geoStories: boolean;
  beacon: boolean;
  meetups: boolean;
  tasks: boolean;
  shops: boolean;
}

interface AudioTrack {
  title: string;
  author: string;
  cover: string;
}

interface CurrentUser {
  id: string;
  name: string;
  username: string;
  avatar: string;
  kodexLevel: number;
  kodexPoints: number;
  kodexLevelName: string;
  badges: string[];
  followers: number;
  following: number;
  isCreator: boolean;
  isBeaconActive: boolean;
  dateOfBirth?: string;
  phone?: string;
  bio?: string;
  interests?: string[];
}

interface PendingAction {
  id: string;
  type: string;
  timestamp: number;
}

interface ParentalControls {
  dailyLimit: number | null;
  chatsEnabled: boolean;
  commentsEnabled: boolean;
  geoEnabled: boolean;
}

interface OfflineCacheSettings {
  feedCacheEnabled: boolean;
  cacheSize: '100' | '500' | '1000';
  mediaOfflineEnabled: boolean;
}

interface AppState {
  // Navigation
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;

  // Side menu
  sideMenuOpen: boolean;
  toggleSideMenu: () => void;
  setSideMenuOpen: (open: boolean) => void;

  // Feed
  feedFilter: FeedFilter;
  setFeedFilter: (filter: FeedFilter) => void;

  // Theme
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;

  // User (current logged-in user)
  currentUser: CurrentUser | null;
  currentUserId: string | null;
  setCurrentUser: (user: CurrentUser | null) => void;
  loginUser: (userId: string) => Promise<void>;
  logoutUser: () => void;

  // Notifications
  unreadNotifications: number;
  unreadMessages: number;

  // Content creation
  createModalOpen: boolean;
  setCreateModalOpen: (open: boolean) => void;
  creativeStudioOpen: boolean;
  setCreativeStudioOpen: (open: boolean) => void;

  // Search
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;

  // Notifications overlay
  notificationsOpen: boolean;
  setNotificationsOpen: (open: boolean) => void;

  // Shop
  shopOpen: boolean;
  setShopOpen: (open: boolean) => void;

  // Chat
  activeChatId: string | null;
  setActiveChatId: (id: string | null) => void;

  // Profile view
  viewingProfileId: string | null;
  setViewingProfileId: (id: string | null) => void;

  // Map filters
  mapFilters: MapFilters;
  toggleMapFilter: (filter: keyof MapFilters) => void;

  // Mini audio player
  audioPlayerOpen: boolean;
  setAudioPlayerOpen: (open: boolean) => void;
  currentAudioTrack: AudioTrack | null;
  setCurrentAudioTrack: (track: AudioTrack | null) => void;
  isAudioPlaying: boolean;
  setIsAudioPlaying: (playing: boolean) => void;

  // Full-screen audio player
  audioFullPlayerOpen: boolean;
  setAudioFullPlayerOpen: (open: boolean) => void;

  // Admin panel
  adminPanelOpen: boolean;
  setAdminPanelOpen: (open: boolean) => void;

  // Business screen
  businessOpen: boolean;
  setBusinessOpen: (open: boolean) => void;

  // Rooms screen
  roomsOpen: boolean;
  setRoomsOpen: (open: boolean) => void;

  // Kodex screen
  kodexOpen: boolean;
  setKodexOpen: (open: boolean) => void;

  // Settings screen
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;

  // Wallet screen
  walletOpen: boolean;
  setWalletOpen: (open: boolean) => void;

  // Volunteer screen
  volunteerOpen: boolean;
  setVolunteerOpen: (open: boolean) => void;

  // Story viewer
  storyViewerOpen: boolean;
  setStoryViewerOpen: (open: boolean) => void;
  storyViewerIndex: number;
  setStoryViewerIndex: (index: number) => void;

  // Post detail overlay
  postDetailOpen: boolean;
  setPostDetailOpen: (open: boolean) => void;
  postDetailPostId: string | null;
  setPostDetailPostId: (id: string | null) => void;

  // Onboarding
  onboardingOpen: boolean;
  setOnboardingOpen: (open: boolean) => void;

  // User profile view (another user)
  viewingUserId: string | null;
  setViewingUserId: (id: string | null) => void;
  userProfileOpen: boolean;
  setUserProfileOpen: (open: boolean) => void;

  // Events screen
  eventsOpen: boolean;
  setEventsOpen: (open: boolean) => void;

  // Achievements screen
  achievementsOpen: boolean;
  setAchievementsOpen: (open: boolean) => void;

  // Trending screen
  trendingOpen: boolean;
  setTrendingOpen: (open: boolean) => void;

  // Daily check-in screen
  checkinOpen: boolean;
  setCheckinOpen: (open: boolean) => void;

  // Bookmarks screen
  bookmarksOpen: boolean;
  setBookmarksOpen: (open: boolean) => void;

  // Friends screen
  friendsOpen: boolean;
  setFriendsOpen: (open: boolean) => void;

  // QR profile screen
  qrProfileOpen: boolean;
  setQRProfileOpen: (open: boolean) => void;

  // Game center
  gameCenterOpen: boolean;
  setGameCenterOpen: (open: boolean) => void;

  // Mood status
  moodStatusOpen: boolean;
  setMoodStatusOpen: (open: boolean) => void;
  userMood: string | null;
  setUserMood: (mood: string | null) => void;

  // Discover screen
  discoverOpen: boolean;
  setDiscoverOpen: (open: boolean) => void;

  // AI Assistant
  aiAssistantOpen: boolean;
  setAiAssistantOpen: (open: boolean) => void;

  // Beacon screen
  beaconOpen: boolean;
  setBeaconOpen: (open: boolean) => void;

  // Communities screen
  communitiesOpen: boolean;
  setCommunitiesOpen: (open: boolean) => void;

  // Subscriptions screen
  subscriptionsOpen: boolean;
  setSubscriptionsOpen: (open: boolean) => void;

  // Mentorship screen
  mentorshipOpen: boolean;
  setMentorshipOpen: (open: boolean) => void;

  // District feed screen
  districtFeedOpen: boolean;
  setDistrictFeedOpen: (open: boolean) => void;

  // Auth
  authState: AuthState;
  setAuthState: (state: AuthState) => void;
  phoneNumber: string;
  setPhoneNumber: (phone: string) => void;
  isMinor: boolean;
  setIsMinor: (minor: boolean) => void;

  // User Subscription
  userSubscription: UserSubscriptionState;
  setUserSubscription: (sub: UserSubscriptionState) => void;

  // Desktop sidebar
  desktopSidebarCollapsed: boolean;
  setDesktopSidebarCollapsed: (collapsed: boolean) => void;

  // Right panel
  rightPanelOpen: boolean;
  setRightPanelOpen: (open: boolean) => void;

  // Video section
  videoCategory: string;
  setVideoCategory: (cat: string) => void;
  videoSection: 'recommendations' | 'shorts' | 'subscriptions' | 'trending';
  setVideoSection: (section: 'recommendations' | 'shorts' | 'subscriptions' | 'trending') => void;
  videoPlayerOpen: boolean;
  setVideoPlayerOpen: (open: boolean) => void;
  activeVideoId: string | null;
  setActiveVideoId: (id: string | null) => void;
  videoUploadOpen: boolean;
  setVideoUploadOpen: (open: boolean) => void;
  playlistOpen: boolean;
  setPlaylistOpen: (open: boolean) => void;

  // Network status
  isOnline: boolean;
  setIsOnline: (online: boolean) => void;

  // Pending actions (offline queue)
  pendingActions: PendingAction[];
  addPendingAction: (action: PendingAction) => void;
  removePendingAction: (id: string) => void;

  // Parental controls
  parentalControls: ParentalControls;
  setParentalControls: (controls: Partial<ParentalControls>) => void;

  // Offline cache settings
  offlineCacheSettings: OfflineCacheSettings;
  setOfflineCacheSettings: (settings: Partial<OfflineCacheSettings>) => void;

  // Parental control screen
  parentalControlOpen: boolean;
  setParentalControlOpen: (open: boolean) => void;

  // User subscriptions management screen
  userSubscriptionsOpen: boolean;
  setUserSubscriptionsOpen: (open: boolean) => void;

  // Close all overlays
  closeAllOverlays: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Navigation
  activeTab: 'home',
  setActiveTab: (tab) => set({ activeTab: tab }),

  // Side menu
  sideMenuOpen: false,
  toggleSideMenu: () => set((state) => ({ sideMenuOpen: !state.sideMenuOpen })),
  setSideMenuOpen: (open) => set({ sideMenuOpen: open }),

  // Feed
  feedFilter: 'all',
  setFeedFilter: (filter) => set({ feedFilter: filter }),

  // Theme
  theme: 'auto',
  setTheme: (theme) => set({ theme }),

  // Current user — loaded from localStorage or API (default mock user for demo)
  currentUser: {
    id: 'user-1',
    name: 'Алексей Петров',
    username: 'alexey_p',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
    kodexLevel: 5,
    kodexPoints: 12450,
    kodexLevelName: 'Легенда',
    badges: ['early_adopter', 'content_creator', 'beacon_pioneer'],
    followers: 1234,
    following: 567,
    isCreator: true,
    isBeaconActive: true,
  },
  currentUserId: (typeof window !== 'undefined' && typeof localStorage !== 'undefined')
    ? localStorage.getItem('tochka_user_id')
    : null,
  setCurrentUser: (user) => set({ currentUser: user }),
  loginUser: async (userId: string) => {
    try {
      const res = await fetch(`/api/users/${userId}`);
      if (res.ok) {
        const user = await res.json();
        const kodexLevel = user.kodexLevel ?? 1;
        const mappedUser: CurrentUser = {
          id: user.id,
          name: user.name || '',
          username: user.username || '',
          avatar: user.avatar || '',
          kodexLevel,
          kodexPoints: user.kodexPoints ?? 0,
          kodexLevelName: user.kodexLevelName || getKodexLevelName(kodexLevel),
          badges: parseBadges(user.badges),
          followers: user.followers ?? 0,
          following: user.following ?? 0,
          isCreator: user.isCreator ?? false,
          isBeaconActive: user.isBeaconActive ?? false,
          dateOfBirth: user.dateOfBirth,
          phone: user.phone,
          bio: user.bio,
          interests: user.interests,
        };
        set({ currentUser: mappedUser, currentUserId: userId, authState: 'authenticated' });
        if (typeof localStorage !== 'undefined') {
          localStorage.setItem('tochka_user_id', userId);
        }
      } else {
        // Fallback to mock data if API fails
        const { users } = await import('@/lib/mock-data');
        const mockUser = users.find((u) => u.id === userId);
        if (mockUser) {
          const mappedUser: CurrentUser = {
            id: mockUser.id,
            name: mockUser.name,
            username: mockUser.username,
            avatar: mockUser.avatar,
            kodexLevel: mockUser.kodexLevel,
            kodexPoints: mockUser.kodexPoints,
            kodexLevelName: mockUser.kodexLevelName,
            badges: mockUser.badges,
            followers: mockUser.followers,
            following: mockUser.following,
            isCreator: true,
            isBeaconActive: mockUser.isBeaconActive,
            interests: mockUser.interests,
          };
          set({ currentUser: mappedUser, currentUserId: userId, authState: 'authenticated' });
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('tochka_user_id', userId);
          }
        }
      }
    } catch {
      // Fallback to mock data on network error
      try {
        const { users } = await import('@/lib/mock-data');
        const mockUser = users.find((u) => u.id === userId);
        if (mockUser) {
          const mappedUser: CurrentUser = {
            id: mockUser.id,
            name: mockUser.name,
            username: mockUser.username,
            avatar: mockUser.avatar,
            kodexLevel: mockUser.kodexLevel,
            kodexPoints: mockUser.kodexPoints,
            kodexLevelName: mockUser.kodexLevelName,
            badges: mockUser.badges,
            followers: mockUser.followers,
            following: mockUser.following,
            isCreator: true,
            isBeaconActive: mockUser.isBeaconActive,
            interests: mockUser.interests,
          };
          set({ currentUser: mappedUser, currentUserId: userId, authState: 'authenticated' });
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem('tochka_user_id', userId);
          }
        }
      } catch {
        // Final fallback
      }
    }
  },
  logoutUser: () => {
    set({
      currentUser: null,
      currentUserId: null,
      authState: 'unauthenticated',
      phoneNumber: '',
      isMinor: false,
    });
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('tochka_user_id');
    }
  },

  // Notifications
  unreadNotifications: 12,
  unreadMessages: 5,

  // Content creation
  createModalOpen: false,
  setCreateModalOpen: (open) => set({ createModalOpen: open }),
  creativeStudioOpen: false,
  setCreativeStudioOpen: (open) => set({ creativeStudioOpen: open }),

  // Search
  searchOpen: false,
  setSearchOpen: (open) => set({ searchOpen: open }),
  searchQuery: '',
  setSearchQuery: (q) => set({ searchQuery: q }),

  // Notifications overlay
  notificationsOpen: false,
  setNotificationsOpen: (open) => set({ notificationsOpen: open }),

  // Shop
  shopOpen: false,
  setShopOpen: (open) => set({ shopOpen: open }),

  // Chat
  activeChatId: null,
  setActiveChatId: (id) => set({ activeChatId: id }),

  // Profile view
  viewingProfileId: null,
  setViewingProfileId: (id) => set({ viewingProfileId: id }),

  // Map filters
  mapFilters: {
    geoStories: true,
    beacon: true,
    meetups: true,
    tasks: false,
    shops: false,
  },
  toggleMapFilter: (filter) =>
    set((state) => ({
      mapFilters: {
        ...state.mapFilters,
        [filter]: !state.mapFilters[filter],
      },
    })),

  // Mini audio player
  audioPlayerOpen: false,
  setAudioPlayerOpen: (open) => set({ audioPlayerOpen: open }),
  currentAudioTrack: null,
  setCurrentAudioTrack: (track) => set({ currentAudioTrack: track }),
  isAudioPlaying: false,
  setIsAudioPlaying: (playing) => set({ isAudioPlaying: playing }),

  // Full-screen audio player
  audioFullPlayerOpen: false,
  setAudioFullPlayerOpen: (open) => set({ audioFullPlayerOpen: open }),

  // Admin panel
  adminPanelOpen: false,
  setAdminPanelOpen: (open) => set({ adminPanelOpen: open }),

  // Business screen
  businessOpen: false,
  setBusinessOpen: (open) => set({ businessOpen: open }),

  // Rooms screen
  roomsOpen: false,
  setRoomsOpen: (open) => set({ roomsOpen: open }),

  // Kodex screen
  kodexOpen: false,
  setKodexOpen: (open) => set({ kodexOpen: open }),

  // Settings screen
  settingsOpen: false,
  setSettingsOpen: (open) => set({ settingsOpen: open }),

  // Wallet screen
  walletOpen: false,
  setWalletOpen: (open) => set({ walletOpen: open }),

  // Volunteer screen
  volunteerOpen: false,
  setVolunteerOpen: (open) => set({ volunteerOpen: open }),

  // Story viewer
  storyViewerOpen: false,
  setStoryViewerOpen: (open) => set({ storyViewerOpen: open }),
  storyViewerIndex: 0,
  setStoryViewerIndex: (index) => set({ storyViewerIndex: index }),

  // Post detail overlay
  postDetailOpen: false,
  setPostDetailOpen: (open) => set({ postDetailOpen: open }),
  postDetailPostId: null,
  setPostDetailPostId: (id) => set({ postDetailPostId: id }),

  // Onboarding
  onboardingOpen: false,
  setOnboardingOpen: (open) => set({ onboardingOpen: open }),

  // User profile view (another user)
  viewingUserId: null,
  setViewingUserId: (id) => set({ viewingUserId: id }),
  userProfileOpen: false,
  setUserProfileOpen: (open) => set({ userProfileOpen: open }),

  // Events screen
  eventsOpen: false,
  setEventsOpen: (open) => set({ eventsOpen: open }),

  // Achievements screen
  achievementsOpen: false,
  setAchievementsOpen: (open) => set({ achievementsOpen: open }),

  // Trending screen
  trendingOpen: false,
  setTrendingOpen: (open) => set({ trendingOpen: open }),

  // Daily check-in screen
  checkinOpen: false,
  setCheckinOpen: (open) => set({ checkinOpen: open }),

  // Bookmarks screen
  bookmarksOpen: false,
  setBookmarksOpen: (open) => set({ bookmarksOpen: open }),

  // Friends screen
  friendsOpen: false,
  setFriendsOpen: (open) => set({ friendsOpen: open }),

  // QR profile screen
  qrProfileOpen: false,
  setQRProfileOpen: (open) => set({ qrProfileOpen: open }),

  // Game center
  gameCenterOpen: false,
  setGameCenterOpen: (open) => set({ gameCenterOpen: open }),

  // Mood status
  moodStatusOpen: false,
  setMoodStatusOpen: (open) => set({ moodStatusOpen: open }),
  userMood: null,
  setUserMood: (mood) => set({ userMood: mood }),

  // Discover screen
  discoverOpen: false,
  setDiscoverOpen: (open) => set({ discoverOpen: open }),

  // AI Assistant
  aiAssistantOpen: false,
  setAiAssistantOpen: (open) => set({ aiAssistantOpen: open }),

  // Beacon screen
  beaconOpen: false,
  setBeaconOpen: (open) => set({ beaconOpen: open }),

  // Communities screen
  communitiesOpen: false,
  setCommunitiesOpen: (open) => set({ communitiesOpen: open }),

  // Subscriptions screen
  subscriptionsOpen: false,
  setSubscriptionsOpen: (open) => set({ subscriptionsOpen: open }),

  // Mentorship screen
  mentorshipOpen: false,
  setMentorshipOpen: (open) => set({ mentorshipOpen: open }),

  // District feed screen
  districtFeedOpen: false,
  setDistrictFeedOpen: (open) => set({ districtFeedOpen: open }),

  // Auth
  authState: 'unauthenticated',
  setAuthState: (state) => set({ authState: state }),
  phoneNumber: '',
  setPhoneNumber: (phone) => set({ phoneNumber: phone }),
  isMinor: false,
  setIsMinor: (minor) => set({ isMinor: minor }),

  // User Subscription
  userSubscription: {
    plan: 'Плюс',
    planId: 'plan-plus',
    status: 'trial',
    trialEndsAt: '2025-03-15',
    nextBilling: '2025-03-15',
    startedAt: '2025-03-08',
  },
  setUserSubscription: (sub) => set({ userSubscription: sub }),

  // Desktop sidebar
  desktopSidebarCollapsed: false,
  setDesktopSidebarCollapsed: (collapsed) => set({ desktopSidebarCollapsed: collapsed }),

  // Right panel
  rightPanelOpen: false,
  setRightPanelOpen: (open) => set({ rightPanelOpen: open }),

  // Network status
  isOnline: true,
  setIsOnline: (online) => set({ isOnline: online }),

  // Pending actions
  pendingActions: [],
  addPendingAction: (action) => set((state) => ({ pendingActions: [...state.pendingActions, action] })),
  removePendingAction: (id) => set((state) => ({ pendingActions: state.pendingActions.filter((a) => a.id !== id) })),

  // Parental controls
  parentalControls: {
    dailyLimit: null,
    chatsEnabled: true,
    commentsEnabled: true,
    geoEnabled: true,
  },
  setParentalControls: (controls) => set((state) => ({ parentalControls: { ...state.parentalControls, ...controls } })),

  // Offline cache settings
  offlineCacheSettings: {
    feedCacheEnabled: false,
    cacheSize: '100',
    mediaOfflineEnabled: false,
  },
  setOfflineCacheSettings: (settings) => set((state) => ({ offlineCacheSettings: { ...state.offlineCacheSettings, ...settings } })),

  // Parental control screen
  parentalControlOpen: false,
  setParentalControlOpen: (open) => set({ parentalControlOpen: open }),

  // User subscriptions management screen
  userSubscriptionsOpen: false,
  setUserSubscriptionsOpen: (open) => set({ userSubscriptionsOpen: open }),

  // Video section
  videoCategory: 'Все',
  setVideoCategory: (cat) => set({ videoCategory: cat }),
  videoSection: 'recommendations',
  setVideoSection: (section) => set({ videoSection: section }),
  videoPlayerOpen: false,
  setVideoPlayerOpen: (open) => set({ videoPlayerOpen: open }),
  activeVideoId: null,
  setActiveVideoId: (id) => set({ activeVideoId: id }),
  videoUploadOpen: false,
  setVideoUploadOpen: (open) => set({ videoUploadOpen: open }),
  playlistOpen: false,
  setPlaylistOpen: (open) => set({ playlistOpen: open }),

  // Close all overlays
  closeAllOverlays: () => set({
    sideMenuOpen: false,
    createModalOpen: false,
    creativeStudioOpen: false,
    searchOpen: false,
    notificationsOpen: false,
    shopOpen: false,
    adminPanelOpen: false,
    businessOpen: false,
    roomsOpen: false,
    kodexOpen: false,
    walletOpen: false,
    volunteerOpen: false,
    storyViewerOpen: false,
    postDetailOpen: false,
    postDetailPostId: null,
    onboardingOpen: false,
    userProfileOpen: false,
    viewingUserId: null,
    audioFullPlayerOpen: false,
    settingsOpen: false,
    eventsOpen: false,
    achievementsOpen: false,
    trendingOpen: false,
    checkinOpen: false,
    bookmarksOpen: false,
    friendsOpen: false,
    qrProfileOpen: false,
    gameCenterOpen: false,
    moodStatusOpen: false,
    discoverOpen: false,
    aiAssistantOpen: false,
    beaconOpen: false,
    communitiesOpen: false,
    subscriptionsOpen: false,
    mentorshipOpen: false,
    districtFeedOpen: false,
    videoPlayerOpen: false,
    activeVideoId: null,
    videoUploadOpen: false,
    playlistOpen: false,
    parentalControlOpen: false,
    userSubscriptionsOpen: false,
  }),
}));
