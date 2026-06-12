// ============================================
// TOCHKA (Точка) - React Query API Hooks
// All data-fetching hooks for the application
// ============================================

'use client'

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
  postsApi,
  usersApi,
  clipsApi,
  chatsApi,
  messagesApi,
  productsApi,
  notificationsApi,
  storiesApi,
  likesApi,
  commentsApi,
  followsApi,
  authApi,
  type PostResponse,
  type PostsResponse,
  type ClipResponse,
  type ClipsResponse,
  type UserResponse,
  type UsersResponse,
  type ChatsResponse,
  type ChatResponse,
  type MessagesResponse,
  type MessageResponse,
  type ProductsResponse,
  type ProductResponse,
  type StoriesResponse,
  type NotificationsResponse,
  type FollowResponse,
} from '@/lib/api'

// --------------------------------------------
// Auth
// --------------------------------------------
export function useRegister() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.register,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
  })
}

export function useLogin() {
  return useMutation({
    mutationFn: authApi.login,
  })
}

// --------------------------------------------
// Posts
// --------------------------------------------
export function usePosts(page = 1, filter = 'all') {
  return useQuery({
    queryKey: ['posts', page, filter],
    queryFn: () => postsApi.getAll(page, 20, filter),
    staleTime: 30 * 1000,
  })
}

export function usePost(id: string) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => postsApi.getById(id),
    enabled: !!id,
  })
}

export function useCreatePost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: postsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

export function useUpdatePost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      postsApi.update(id, data),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      queryClient.invalidateQueries({ queryKey: ['posts', variables.id] })
    },
  })
}

export function useDeletePost() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: postsApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

// --------------------------------------------
// Clips
// --------------------------------------------
export function useClips(page = 1) {
  return useQuery({
    queryKey: ['clips', page],
    queryFn: () => clipsApi.getAll(page),
    staleTime: 30 * 1000,
  })
}

export function useCreateClip() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: clipsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['clips'] })
    },
  })
}

// --------------------------------------------
// Users
// --------------------------------------------
export function useUsers(page = 1) {
  return useQuery({
    queryKey: ['users', page],
    queryFn: () => usersApi.getAll(page),
    staleTime: 60 * 1000,
  })
}

export function useUser(id: string) {
  return useQuery({
    queryKey: ['users', id],
    queryFn: () => usersApi.getById(id),
    enabled: !!id,
    staleTime: 30 * 1000,
  })
}

export function useUserSearch(query: string) {
  return useQuery({
    queryKey: ['users', 'search', query],
    queryFn: () => usersApi.search(query),
    enabled: !!query.trim(),
    staleTime: 10 * 1000,
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Record<string, unknown> }) =>
      usersApi.update(id, data),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
      queryClient.invalidateQueries({ queryKey: ['users', variables.id] })
    },
  })
}

// --------------------------------------------
// Likes
// --------------------------------------------
export function useToggleLike() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: likesApi.toggle,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] })
      queryClient.invalidateQueries({ queryKey: ['clips'] })
    },
  })
}

// --------------------------------------------
// Comments
// --------------------------------------------
export function useComments(postId: string, page = 1) {
  return useQuery({
    queryKey: ['comments', postId, page],
    queryFn: () => commentsApi.getByPost(postId, page),
    enabled: !!postId,
  })
}

export function useCreateComment() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: commentsApi.create,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['comments', variables.postId] })
      queryClient.invalidateQueries({ queryKey: ['posts'] })
    },
  })
}

// --------------------------------------------
// Chats
// --------------------------------------------
export function useChats(userId: string) {
  return useQuery({
    queryKey: ['chats', userId],
    queryFn: () => chatsApi.getByUser(userId),
    enabled: !!userId,
    staleTime: 10 * 1000,
  })
}

export function useChat(id: string) {
  return useQuery({
    queryKey: ['chats', id],
    queryFn: () => chatsApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateChat() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: chatsApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}

// --------------------------------------------
// Messages
// --------------------------------------------
export function useMessages(chatId: string, page = 1) {
  return useQuery({
    queryKey: ['messages', chatId, page],
    queryFn: () => messagesApi.getByChat(chatId, page),
    enabled: !!chatId,
    staleTime: 5 * 1000,
    refetchInterval: 10 * 1000,
  })
}

export function useSendMessage() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: messagesApi.send,
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.chatId] })
      queryClient.invalidateQueries({ queryKey: ['chats'] })
    },
  })
}

// --------------------------------------------
// Products
// --------------------------------------------
export function useProducts(page = 1, category?: string) {
  return useQuery({
    queryKey: ['products', page, category],
    queryFn: () => productsApi.getAll(page, 20, category),
    staleTime: 60 * 1000,
  })
}

export function useProduct(id: string) {
  return useQuery({
    queryKey: ['products', id],
    queryFn: () => productsApi.getById(id),
    enabled: !!id,
  })
}

// --------------------------------------------
// Stories
// --------------------------------------------
export function useStories() {
  return useQuery({
    queryKey: ['stories'],
    queryFn: () => storiesApi.getAll(),
    staleTime: 30 * 1000,
  })
}

export function useCreateStory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: storiesApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stories'] })
    },
  })
}

export function useMarkStoryViewed() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ storyId, userId }: { storyId: string; userId: string }) =>
      storiesApi.markViewed(storyId, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['stories'] })
    },
  })
}

// --------------------------------------------
// Notifications
// --------------------------------------------
export function useNotifications(userId: string, page = 1) {
  return useQuery({
    queryKey: ['notifications', userId, page],
    queryFn: () => notificationsApi.getByUser(userId, page),
    enabled: !!userId,
    staleTime: 15 * 1000,
    refetchInterval: 30 * 1000,
  })
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: notificationsApi.markRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}

export function useMarkAllNotificationsRead() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: notificationsApi.markAllRead,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] })
    },
  })
}

// --------------------------------------------
// Follows
// --------------------------------------------
export function useToggleFollow() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: followsApi.toggle,
    onMutate: async (variables) => {
      // Optimistic update: immediately update user followers count
      await queryClient.cancelQueries({ queryKey: ['users'] })
      const previousUser = queryClient.getQueryData(['users', variables.followingId])
      return { previousUser }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] })
    },
    onError: (_err, variables, context) => {
      if (context?.previousUser) {
        queryClient.setQueryData(['users', variables.followingId], context.previousUser)
      }
    },
  })
}

export function useFollowers(userId: string) {
  return useQuery({
    queryKey: ['follows', 'followers', userId],
    queryFn: () => followsApi.getFollowers(userId),
    enabled: !!userId,
  })
}

export function useFollowing(userId: string) {
  return useQuery({
    queryKey: ['follows', 'following', userId],
    queryFn: () => followsApi.getFollowing(userId),
    enabled: !!userId,
  })
}
