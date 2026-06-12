// ============================================
// TOCHKA (Точка) - API Response Transforms
// Adds computed fields to DB objects before returning them as API responses
// ============================================

const KODEX_LEVEL_NAMES: Record<number, string> = {
  1: 'Новичок',
  2: 'Активист',
  3: 'Мастер',
  4: 'Эксперт',
  5: 'Легенда',
}

/**
 * Transforms a raw Prisma User object into the API response format.
 * - Adds `kodexLevelName` computed from `kodexLevel`
 * - Parses `badges` from comma-separated string to `string[]`
 */
export function transformUser(user: any): any {
  if (!user) return user
  return {
    ...user,
    kodexLevelName: KODEX_LEVEL_NAMES[user.kodexLevel] || 'Новичок',
    badges: typeof user.badges === 'string' && user.badges.length > 0
      ? user.badges.split(',').filter(Boolean)
      : Array.isArray(user.badges)
        ? user.badges
        : [],
  }
}

/**
 * Transforms a raw Prisma Post object (with included author) into the API response format.
 * - Transforms the author using `transformUser`
 */
export function transformPost(post: any): any {
  if (!post) return post
  return {
    ...post,
    author: post.author ? transformUser(post.author) : post.author,
    comments: post.comments
      ? post.comments.map((comment: { author: unknown }) => ({
          ...comment,
          author: comment.author ? transformUser(comment.author) : comment.author,
        }))
      : post.comments,
  }
}

/**
 * Transforms a raw Prisma Clip object (with included author) into the API response format.
 * - Transforms the author using `transformUser`
 */
export function transformClip(clip: any): any {
  if (!clip) return clip
  return {
    ...clip,
    author: clip.author ? transformUser(clip.author) : clip.author,
  }
}
