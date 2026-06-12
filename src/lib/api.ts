// ============================================
// TOCHKA (Точка) - Comprehensive API Client
// All API calls go through this module
// ============================================

const API_BASE = '/api';

// Generic fetch helper
async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    const errorBody = await res.text().catch(() => '');
    throw new Error(`API Error: ${res.status} — ${errorBody || res.statusText}`);
  }
  return res.json();
}

// --------------------------------------------
// Auth
// --------------------------------------------
export const authApi = {
  register: (data: { phone: string; username: string; name: string; dateOfBirth: string }) =>
    apiFetch<AuthResponse>('/auth', { method: 'POST', body: JSON.stringify(data) }),
  login: (phone: string) =>
    apiFetch<AuthResponse>('/auth', { method: 'PUT', body: JSON.stringify({ phone }) }),
};

// --------------------------------------------
// Users
// --------------------------------------------
export const usersApi = {
  getAll: (page = 1, limit = 20) =>
    apiFetch<UsersResponse>(`/users?page=${page}&limit=${limit}`),
  getById: (id: string) =>
    apiFetch<UserResponse>(`/users/${id}`),
  search: (query: string) =>
    apiFetch<UsersResponse>(`/users?search=${encodeURIComponent(query)}`),
  update: (id: string, data: Record<string, unknown>) =>
    apiFetch<UserResponse>('/users', { method: 'PUT', body: JSON.stringify({ id, ...data }) }),
};

// --------------------------------------------
// Posts
// --------------------------------------------
export const postsApi = {
  getAll: (page = 1, limit = 20, filter = 'all') =>
    apiFetch<PostsResponse>(`/posts?page=${page}&limit=${limit}&filter=${filter}`),
  getById: (id: string) =>
    apiFetch<PostResponse>(`/posts/${id}`),
  create: (data: { text: string; images?: string; tags?: string; geoTag?: string; isAdultContent?: boolean; authorId: string }) =>
    apiFetch<PostResponse>('/posts', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: string, data: Record<string, unknown>) =>
    apiFetch<PostResponse>('/posts', { method: 'PUT', body: JSON.stringify({ id, ...data }) }),
  delete: (id: string) =>
    apiFetch<{ success: boolean }>('/posts', { method: 'DELETE', body: JSON.stringify({ id }) }),
};

// --------------------------------------------
// Clips
// --------------------------------------------
export const clipsApi = {
  getAll: (page = 1, limit = 20) =>
    apiFetch<ClipsResponse>(`/clips?page=${page}&limit=${limit}`),
  getById: (id: string) =>
    apiFetch<ClipResponse>(`/clips/${id}`),
  create: (data: { videoUrl: string; caption?: string; authorId: string; audioTrack?: string }) =>
    apiFetch<ClipResponse>('/clips', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch<{ success: boolean }>('/clips', { method: 'DELETE', body: JSON.stringify({ id }) }),
};

// --------------------------------------------
// Likes
// --------------------------------------------
export const likesApi = {
  toggle: (data: { userId: string; targetType: 'post' | 'clip' | 'comment'; targetId: string }) =>
    apiFetch<LikeResponse>('/likes', { method: 'POST', body: JSON.stringify(data) }),
  getByTarget: (targetType: string, targetId: string) =>
    apiFetch<LikesResponse>(`/likes?targetType=${targetType}&targetId=${targetId}`),
};

// --------------------------------------------
// Comments
// --------------------------------------------
export const commentsApi = {
  getByPost: (postId: string, page = 1, limit = 20) =>
    apiFetch<CommentsResponse>(`/comments?postId=${postId}&page=${page}&limit=${limit}`),
  create: (data: { text: string; postId: string; authorId: string }) =>
    apiFetch<CommentResponse>('/comments', { method: 'POST', body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch<{ success: boolean }>('/comments', { method: 'DELETE', body: JSON.stringify({ id }) }),
};

// --------------------------------------------
// Chats
// --------------------------------------------
export const chatsApi = {
  getByUser: (userId: string) =>
    apiFetch<ChatsResponse>(`/chats?userId=${userId}`),
  getById: (id: string) =>
    apiFetch<ChatResponse>(`/chats/${id}`),
  create: (data: { participantIds: string[]; name?: string; isGroup?: boolean }) =>
    apiFetch<ChatResponse>('/chats', { method: 'POST', body: JSON.stringify(data) }),
};

// --------------------------------------------
// Messages
// --------------------------------------------
export const messagesApi = {
  getByChat: (chatId: string, page = 1, limit = 50) =>
    apiFetch<MessagesResponse>(`/messages?chatId=${chatId}&page=${page}&limit=${limit}`),
  send: (data: { chatId: string; senderId: string; text: string; type?: string }) =>
    apiFetch<MessageResponse>('/messages', { method: 'POST', body: JSON.stringify(data) }),
};

// --------------------------------------------
// Products
// --------------------------------------------
export const productsApi = {
  getAll: (page = 1, limit = 20, category?: string) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (category) params.set('category', category);
    return apiFetch<ProductsResponse>(`/products?${params.toString()}`);
  },
  getById: (id: string) =>
    apiFetch<ProductResponse>(`/products/${id}`),
};

// --------------------------------------------
// Stories
// --------------------------------------------
export const storiesApi = {
  getAll: () =>
    apiFetch<StoriesResponse>('/stories'),
  create: (data: { authorId: string; mediaUrl: string; type?: string }) =>
    apiFetch<StoryResponse>('/stories', { method: 'POST', body: JSON.stringify(data) }),
  markViewed: (storyId: string, userId: string) =>
    apiFetch<{ success: boolean }>('/stories', { method: 'PUT', body: JSON.stringify({ storyId, userId, viewed: true }) }),
};

// --------------------------------------------
// Notifications
// --------------------------------------------
export const notificationsApi = {
  getByUser: (userId: string, page = 1, limit = 30) =>
    apiFetch<NotificationsResponse>(`/notifications?userId=${userId}&page=${page}&limit=${limit}`),
  markRead: (id: string) =>
    apiFetch<{ success: boolean }>('/notifications', { method: 'PUT', body: JSON.stringify({ id, read: true }) }),
  markAllRead: (userId: string) =>
    apiFetch<{ success: boolean }>('/notifications', { method: 'PUT', body: JSON.stringify({ userId, markAllRead: true }) }),
};

// --------------------------------------------
// Follows
// --------------------------------------------
export const followsApi = {
  toggle: (data: { followerId: string; followingId: string }) =>
    apiFetch<FollowResponse>('/follows', { method: 'POST', body: JSON.stringify(data) }),
  getFollowers: (userId: string) =>
    apiFetch<UsersResponse>(`/follows?userId=${userId}&type=followers`),
  getFollowing: (userId: string) =>
    apiFetch<UsersResponse>(`/follows?userId=${userId}&type=following`),
};

// --------------------------------------------
// API Response Types
// --------------------------------------------
interface AuthResponse {
  user: {
    id: string;
    name: string;
    username: string;
    avatar: string;
    phone?: string;
    dateOfBirth?: string;
    kodexLevel?: number;
    kodexPoints?: number;
    kodexLevelName?: string;
    badges?: string[];
    followers?: number;
    following?: number;
  };
  token?: string;
}

interface UserResponse {
  id: string;
  name: string;
  username: string;
  avatar: string;
  phone?: string;
  dateOfBirth?: string;
  kodexLevel?: number;
  kodexPoints?: number;
  kodexLevelName?: string;
  badges?: string[];
  followers?: number;
  following?: number;
  bio?: string;
  isBeaconActive?: boolean;
  interests?: string[];
}

interface UsersResponse {
  users: UserResponse[];
  total?: number;
  page?: number;
  limit?: number;
}

interface PostResponse {
  id: string;
  text: string;
  images?: string;
  tags?: string;
  geoTag?: string;
  isAdultContent?: boolean;
  authorId: string;
  author?: UserResponse;
  reactions?: Record<string, number>;
  commentsCount?: number;
  sharesCount?: number;
  timestamp?: string;
  createdAt?: string;
}

interface PostsResponse {
  posts: PostResponse[];
  total?: number;
  page?: number;
  limit?: number;
}

interface ClipResponse {
  id: string;
  videoUrl: string;
  caption?: string;
  audioTrack?: string;
  authorId: string;
  author?: UserResponse;
  views?: number;
  likes?: number;
  comments?: number;
  timestamp?: string;
}

interface ClipsResponse {
  clips: ClipResponse[];
  total?: number;
}

interface LikeResponse {
  liked: boolean;
  count: number;
}

interface LikesResponse {
  likes: Array<{ userId: string; targetType: string; targetId: string }>;
  count: number;
}

interface CommentResponse {
  id: string;
  text: string;
  postId: string;
  authorId: string;
  author?: UserResponse;
  timestamp?: string;
}

interface CommentsResponse {
  comments: CommentResponse[];
  total?: number;
}

interface ChatResponse {
  id: string;
  name?: string;
  isGroup?: boolean;
  participants: UserResponse[];
  lastMessage?: MessageResponse;
  lastMessageAt?: string;
}

interface ChatsResponse {
  chats: ChatResponse[];
}

interface MessageResponse {
  id: string;
  chatId: string;
  senderId: string;
  sender?: UserResponse;
  text: string;
  type?: string;
  timestamp?: string;
  status?: string;
}

interface MessagesResponse {
  messages: MessageResponse[];
  total?: number;
}

interface ProductResponse {
  id: string;
  title: string;
  description?: string;
  price: number;
  images?: string;
  category?: string;
  sellerId?: string;
  seller?: UserResponse;
  rating?: number;
  reviewCount?: number;
  inStock?: boolean;
}

interface ProductsResponse {
  products: ProductResponse[];
  total?: number;
}

interface StoryResponse {
  id: string;
  userId: string;
  user?: UserResponse;
  mediaUrl: string;
  type?: string;
  viewed?: boolean;
  timestamp?: string;
  createdAt?: string;
}

interface StoriesResponse {
  stories: StoryResponse[];
}

interface NotificationResponse {
  id: string;
  userId: string;
  type: string;
  icon: string;
  text: string;
  read: boolean;
  timestamp: string;
}

interface NotificationsResponse {
  notifications: NotificationResponse[];
  total?: number;
  unreadCount?: number;
}

interface FollowResponse {
  following: boolean;
  followerCount?: number;
  followingCount?: number;
}

// Re-export types for use in components
export type {
  AuthResponse,
  UserResponse,
  UsersResponse,
  PostResponse,
  PostsResponse,
  ClipResponse,
  ClipsResponse,
  LikeResponse,
  CommentResponse,
  CommentsResponse,
  ChatResponse,
  ChatsResponse,
  MessageResponse,
  MessagesResponse,
  ProductResponse,
  ProductsResponse,
  StoryResponse,
  StoriesResponse,
  NotificationResponse,
  NotificationsResponse,
  FollowResponse,
};
