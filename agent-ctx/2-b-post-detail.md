# Task 2-b: Post Detail Overlay with Comments

## Agent: Main Developer
## Date: 2026-03-05

## Summary
Created a full-screen post detail overlay with scrollable comments for the Tochka social super-app.

## Changes Made

### 1. Mock Data (`src/lib/mock-data.ts`)
- Added `Comment` interface: id, postId, userId, text, timestamp, likesCount, replyToId
- Added `CommentWithUser` interface extending Comment with User
- Added 40 mock comments across posts 1-9 with realistic Russian text
- post-1 has 16 comments (3 reply threads), post-2 has 7 (2 threads), post-3 has 5, post-4 has 4, posts 5-9 have 1-3 each
- Added `getCommentsWithUsers(postId)` helper function

### 2. Zustand Store (`src/stores/app-store.ts`)
- Added `postDetailOpen: boolean` with `setPostDetailOpen`
- Added `postDetailPostId: string | null` with `setPostDetailPostId`
- Updated `closeAllOverlays()` to include both new fields

### 3. PostDetail Component (`src/components/tochka/post-detail.tsx`) — NEW
- Full-screen overlay with backdrop blur and slide-up animation (framer-motion spring)
- Header: back arrow, "Пост" title, comment count (properly declined in Russian), bookmark & share
- Full post content: author info, geo-tag, text, image grid (1/2/3/4+ layouts), reactions, action row
- Scrollable comments section with staggered entrance animations
- Each comment: avatar, name, Kodex dot, timestamp, text, like toggle (Heart), reply button
- Nested replies (1 level deep): left border accent, @mention prefix, smaller avatars
- "Показать ещё комментарии" load-more button (8 per page)
- Comment input: avatar, "Написать комментарий..." placeholder, Send button, Enter key support
- Reply indicator bar when replying to a comment (shows @username, cancel button)
- Empty state placeholder when no comments exist
- Close via back arrow or backdrop click

### 4. PostCard Updates (`src/components/tochka/post-card.tsx`)
- Imported `useAppStore` from `@/stores/app-store`
- Added `openPostDetail` function that calls `closeAllOverlays()` then sets postId and opens overlay
- Post text now clickable (cursor-pointer, onClick=openPostDetail)
- "ещё" button uses stopPropagation to expand without opening detail
- Comments button (MessageCircle) now has onClick=openPostDetail

### 5. Page Integration (`src/app/page.tsx`)
- Imported PostDetail component
- Rendered after other overlays in the component tree

## Technical Notes
- No useEffect for state reset — component remounts naturally when overlay reopens
- Clean lint pass (0 errors, 0 warnings)
- HTTP 200 confirmed on page load
- All Russian language UI throughout
- Primary color #6C5CE7 used for active states and mentions
