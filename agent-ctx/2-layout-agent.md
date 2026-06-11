# Task 2: Main App Layout — Completed

**Task ID**: 2
**Agent**: Layout Agent
**Date**: 2025-03-04

## Summary
Created the main app layout for the Точка (Tochka) social super-app, including bottom tab bar navigation, side menu drawer, app header, audio mini player, and the main page assembly. Also updated the root layout with ThemeProvider and proper Russian metadata. Integrated with existing real section components (HomeFeed, MapScreen, MessagesScreen, ProfileScreen, CreateContentScreen, CreativeStudio).

## Files Created

1. `src/components/tochka/bottom-tab-bar.tsx` — 5-tab mobile bottom navigation
   - Center "Create" button opens modal (setCreateModalOpen) instead of switching tab
2. `src/components/tochka/side-menu.tsx` — Left drawer with user profile & menu items
3. `src/components/tochka/app-header.tsx` — Top header bar with avatar, filter dropdown, search/bell
4. `src/components/tochka/audio-mini-player.tsx` — Mini audio player bar above tab bar
5. `src/components/tochka/placeholder-sections.tsx` — Fallback placeholder screens

## Files Updated

6. `src/components/tochka/home-feed.tsx` — Removed embedded AppHeader and BottomTabBar, now content-only
7. `src/app/page.tsx` — Main page assembly with shell + real section components
8. `src/app/layout.tsx` — ThemeProvider, Russian title, Sonner Toaster

## Key Decisions
- Used existing CSS utility classes from globals.css for bottom tab bar, audio player, etc.
- Side menu uses shadcn Sheet component (side="left")
- Theme toggle uses next-themes with attribute="class" for dark mode
- Center "Create" button opens create modal overlay (not tab switch)
- Removed duplicate navigation from home-feed.tsx (page.tsx provides shared shell)
- CreateContentScreen and CreativeStudio mounted as always-present overlays
- Map and Messages screens get fixed height for full-screen layouts
