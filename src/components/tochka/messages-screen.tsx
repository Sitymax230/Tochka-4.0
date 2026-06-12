'use client';

import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  Phone,
  Video,
  Plus,
  Send,
  Mic,
  Search,
  Lock,
  Users,
  Megaphone,
  Image as ImageIcon,
  Paperclip,
  Check,
  CheckCheck,
  X,
  Smile,
  Pin,
  Volume2,
  VolumeX,
  Archive,
  Reply,
  Play,
  Pause,
} from 'lucide-react';
import { useAppStore } from '@/stores/app-store';
import { chats, messages as allMessages, getUserById, getMessagesByChatId, type Chat, type Message } from '@/lib/mock-data';
import { formatChatTime, truncateText, cn } from '@/lib/utils-tochka';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';

// --------------------------------------------
// Constants
// --------------------------------------------
const REACTION_EMOJIS = ['❤️', '😂', '👍', '🔥', '😮', '😢'] as const;
type ReactionEmoji = typeof REACTION_EMOJIS[number];

const POPULAR_EMOJIS = [
  '😀', '😂', '🥰', '😎', '🤔', '😮', '😢', '🤯',
  '👍', '👎', '❤️', '🔥', '⭐', '🎉', '🙏', '💪',
  '😊', '🥺', '😤', '🤣', '😇', '🤗', '😏', '😬',
];

// Message status type
type MessageStatus = 'sent' | 'delivered' | 'read';

// --------------------------------------------
// Chat type icon helper
// --------------------------------------------
function ChatTypeIcon({ type }: { type: Chat['type'] }) {
  switch (type) {
    case 'private':
      return <Lock className="size-3.5 text-muted-foreground" />;
    case 'group':
      return <Users className="size-3.5 text-muted-foreground" />;
    case 'channel':
      return <Megaphone className="size-3.5 text-muted-foreground" />;
  }
}

// --------------------------------------------
// Online Status on Avatar
// --------------------------------------------
function OnlineStatusAvatar({ avatar, name, isOnline, size = 'md' }: { avatar: string; name: string; isOnline: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const sizeClass = size === 'lg' ? 'size-12' : size === 'md' ? 'size-12' : 'size-9';
  return (
    <div className="relative shrink-0">
      <Avatar className={sizeClass}>
        <AvatarImage src={avatar} alt={name} />
        <AvatarFallback>{name.slice(0, 2)}</AvatarFallback>
      </Avatar>
      <div className={cn(isOnline ? 'online-indicator' : 'offline-indicator')} />
    </div>
  );
}

// --------------------------------------------
// Typing Indicator (Enhanced with framer-motion bounce)
// --------------------------------------------
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5">
      <span className="text-[11px] text-primary font-medium">печатает...</span>
      <div className="flex items-center gap-[4px]">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="size-[5px] rounded-full bg-primary"
            animate={{
              y: [0, -4, 0],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.15,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </div>
  );
}

// --------------------------------------------
// Message Status Icon (Animated)
// --------------------------------------------
function MessageStatusIcon({ status }: { status: MessageStatus }) {
  switch (status) {
    case 'sent':
      return (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <Check className="size-3 opacity-50" />
        </motion.div>
      );
    case 'delivered':
      return (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <CheckCheck className="size-3 opacity-50" />
        </motion.div>
      );
    case 'read':
      return (
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
        >
          <CheckCheck className="size-3 text-blue-400" />
        </motion.div>
      );
  }
}

// --------------------------------------------
// Reaction Picker (shown on long-press / double-tap)
// --------------------------------------------
function ReactionPicker({
  onSelect,
  onClose,
}: {
  onSelect: (emoji: ReactionEmoji) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ scale: 0, opacity: 0, y: 10 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      exit={{ scale: 0, opacity: 0, y: 10 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 z-50 bg-background/70 border border-border/50 rounded-2xl shadow-lg backdrop-blur-xl px-1.5 py-1 flex items-center gap-0.5"
    >
      {REACTION_EMOJIS.map((emoji) => (
        <motion.button
          key={emoji}
          className="p-1.5 hover:bg-accent/50 rounded-lg transition-transform hover:scale-125 active:scale-95 text-lg"
          onClick={(e) => {
            e.stopPropagation();
            onSelect(emoji);
            onClose();
          }}
          whileTap={{ scale: 0.85 }}
        >
          {emoji}
        </motion.button>
      ))}
    </motion.div>
  );
}

// --------------------------------------------
// Reaction Badge (shown below message)
// --------------------------------------------
function ReactionBadge({
  emoji,
  count,
  isOwn,
  onRemove,
}: {
  emoji: string;
  count: number;
  isOwn: boolean;
  onRemove: () => void;
}) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ type: 'spring', stiffness: 500, damping: 25 }}
      whileTap={{ scale: 0.85 }}
      onClick={onRemove}
      className={cn(
        'inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full text-[11px] border transition-colors',
        isOwn
          ? 'bg-primary/15 border-primary/30 text-primary'
          : 'bg-muted/60 border-border text-muted-foreground'
      )}
    >
      <span className="text-[13px]">{emoji}</span>
      {count > 1 && <span className="font-medium">{count}</span>}
    </motion.button>
  );
}

// --------------------------------------------
// Voice Message Player
// --------------------------------------------
function VoiceMessagePlayer({ isOutgoing }: { isOutgoing: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const totalDuration = 12; // seconds (mock)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Generate stable waveform bars
  const waveformRef = useRef<number[]>(
    Array.from({ length: 28 }, () => Math.random() * 12 + 4)
  );

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          const next = prev + 0.1;
          if (next >= totalDuration) {
            setIsPlaying(false);
            setProgress(0);
            setCurrentTime(0);
            return 0;
          }
          setProgress(next / totalDuration);
          return next;
        });
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const activeBarCount = Math.floor(progress * waveformRef.current.length);

  return (
    <div className="flex items-center gap-2.5 w-full min-w-[200px]">
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={togglePlay}
        className={cn(
          'size-8 rounded-full flex items-center justify-center shrink-0 transition-colors',
          isOutgoing
            ? 'bg-primary-foreground/20 text-primary-foreground'
            : 'bg-primary/15 text-primary'
        )}
      >
        {isPlaying ? (
          <Pause className="size-3.5 fill-current" />
        ) : (
          <Play className="size-3.5 fill-current ml-0.5" />
        )}
      </motion.button>

      <div className="flex-1 flex flex-col gap-1">
        <div className="flex gap-[1.5px] items-end h-5 cursor-pointer"
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const pct = x / rect.width;
            setProgress(pct);
            setCurrentTime(pct * totalDuration);
          }}
        >
          {waveformRef.current.map((height, i) => (
            <motion.div
              key={`voice-bar-${i}`}
              className={cn(
                'w-[2px] rounded-full transition-colors duration-150',
                i < activeBarCount
                  ? isOutgoing
                    ? 'bg-primary-foreground/90'
                    : 'bg-primary/70'
                  : isOutgoing
                    ? 'bg-primary-foreground/30'
                    : 'bg-primary/25'
              )}
              style={{ height: `${height}px` }}
              animate={isPlaying && i === activeBarCount ? {
                scaleY: [1, 1.3, 1],
              } : {}}
              transition={isPlaying && i === activeBarCount ? {
                duration: 0.3,
                repeat: Infinity,
              } : {}}
            />
          ))}
        </div>
        <div className="flex items-center justify-between">
          <span className={cn(
            'text-[10px]',
            isOutgoing ? 'text-primary-foreground/60' : 'text-muted-foreground'
          )}>
            {isPlaying ? formatTime(currentTime) : '0:00'}
          </span>
          <span className={cn(
            'text-[10px]',
            isOutgoing ? 'text-primary-foreground/40' : 'text-muted-foreground/60'
          )}>
            {formatTime(totalDuration)}
          </span>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------
// Voice Recording UI (shown while recording)
// --------------------------------------------
function VoiceRecordingUI({
  duration,
  onCancel,
  onSend,
}: {
  duration: number;
  onCancel: () => void;
  onSend: () => void;
}) {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 px-3 py-2"
    >
      {/* Cancel button */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={onCancel}
        className="size-9 rounded-full flex items-center justify-center bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
      >
        <X className="size-4" />
      </motion.button>

      {/* Recording indicator */}
      <div className="flex-1 flex items-center gap-2">
        {/* Pulsing red dot */}
        <motion.div
          className="relative flex items-center justify-center"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="size-3 rounded-full bg-red-500" />
          <motion.div
            className="absolute size-3 rounded-full bg-red-500/40"
            animate={{ scale: [1, 2, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        <span className="text-[13px] text-muted-foreground font-medium">Запись...</span>

        {/* Duration counter */}
        <motion.span
          key={duration}
          className="text-[13px] font-mono text-foreground tabular-nums"
          initial={{ y: -2, opacity: 0.5 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.15 }}
        >
          {formatTime(duration)}
        </motion.span>

        {/* Waveform visualization while recording */}
        <div className="flex items-center gap-[2px]">
          {Array.from({ length: 8 }).map((_, i) => (
            <motion.div
              key={`rec-bar-${i}`}
              className="w-[2px] rounded-full bg-red-400"
              animate={{
                height: [4, Math.random() * 16 + 4, 4],
              }}
              transition={{
                duration: 0.4 + Math.random() * 0.3,
                repeat: Infinity,
                delay: i * 0.05,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>

      {/* Send button */}
      <motion.button
        whileTap={{ scale: 0.85 }}
        onClick={onSend}
        className="size-9 rounded-full flex items-center justify-center bg-[#6C5CE7] text-white hover:bg-[#5B4BD6] transition-colors"
      >
        <Send className="size-4" />
      </motion.button>
    </motion.div>
  );
}

// --------------------------------------------
// Attachment Menu (slide-up from attachment button)
// --------------------------------------------
const ATTACHMENT_OPTIONS = [
  { id: 'photo', emoji: '📷', label: 'Фото' },
  { id: 'video', emoji: '🎥', label: 'Видео' },
  { id: 'geo', emoji: '📍', label: 'Геолокация' },
  { id: 'file', emoji: '📄', label: 'Файл' },
] as const;

function AttachmentMenu({
  onSelect,
  onClose,
}: {
  onSelect: (type: string) => void;
  onClose: () => void;
}) {
  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        className="absolute bottom-full mb-2 left-3 z-50 bg-background/80 border border-border/50 rounded-2xl shadow-xl backdrop-blur-xl p-1.5 min-w-[160px]"
      >
        {ATTACHMENT_OPTIONS.map((option, i) => (
          <motion.button
            key={option.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-2.5 w-full px-3 py-2 rounded-xl hover:bg-accent/50 transition-colors text-left"
            onClick={() => {
              onSelect(option.id);
              onClose();
            }}
          >
            <span className="text-lg">{option.emoji}</span>
            <span className="text-[13px] font-medium">{option.label}</span>
          </motion.button>
        ))}
      </motion.div>
    </>
  );
}

// --------------------------------------------
// Toast Notification (for attachment feedback)
// --------------------------------------------
function ToastNotification({
  message,
  onDone,
}: {
  message: string;
  onDone: () => void;
}) {
  useEffect(() => {
    const t = setTimeout(onDone, 2000);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className="absolute bottom-16 left-1/2 -translate-x-1/2 z-50 bg-foreground text-background px-4 py-2 rounded-full shadow-lg text-[13px] font-medium whitespace-nowrap"
    >
      {message}
    </motion.div>
  );
}

// --------------------------------------------
// Emoji Picker (for input)
// --------------------------------------------
function EmojiPicker({
  onSelect,
  onClose,
}: {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden border-t border-border bg-background"
    >
      <div className="p-2">
        <div className="grid grid-cols-8 gap-0.5">
          {POPULAR_EMOJIS.map((emoji) => (
            <button
              key={emoji}
              className="p-1.5 hover:bg-accent rounded-lg transition-transform hover:scale-110 active:scale-95 text-xl text-center"
              onClick={() => onSelect(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>
        <div className="flex justify-center pt-1.5">
          <button
            className="text-[11px] text-muted-foreground hover:text-foreground transition-colors"
            onClick={onClose}
          >
            Закрыть
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// --------------------------------------------
// Reply Preview (shown above input)
// --------------------------------------------
function ReplyPreview({
  message,
  senderName,
  onClose,
}: {
  message: Message;
  senderName: string;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ height: 0, opacity: 0 }}
      animate={{ height: 'auto', opacity: 1 }}
      exit={{ height: 0, opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="overflow-hidden border-t border-border bg-background"
    >
      <div className="px-3 py-2 flex items-start gap-2">
        <div className="w-0.5 h-8 rounded-full bg-primary shrink-0" />
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-primary">{senderName}</p>
          <p className="text-[12px] text-muted-foreground truncate">
            {message.type === 'voice'
              ? '🎙️ Голосовое сообщение'
              : message.type === 'image'
                ? '📷 Изображение'
                : truncateText(message.text, 40)}
          </p>
        </div>
        <button
          onClick={onClose}
          className="shrink-0 p-1 hover:bg-accent rounded-full transition-colors"
        >
          <X className="size-3.5 text-muted-foreground" />
        </button>
      </div>
    </motion.div>
  );
}

// --------------------------------------------
// Chat List Item with swipe actions
// --------------------------------------------
function ChatListItem({
  chat,
  onClick,
  isPinned,
  isMuted,
  isArchived,
  onTogglePin,
  onToggleMute,
  onToggleArchive,
}: {
  chat: Chat;
  onClick: () => void;
  isPinned: boolean;
  isMuted: boolean;
  isArchived: boolean;
  onTogglePin: () => void;
  onToggleMute: () => void;
  onToggleArchive: () => void;
}) {
  const onlineUsers = ['user-2', 'user-4', 'user-12', 'user-15'];
  const isOnline = chat.type === 'private' && onlineUsers.includes(chat.members[0]);
  const typingChatIds = ['chat-2'];
  const isTyping = typingChatIds.includes(chat.id);

  const x = useMotionValue(0);
  const swipeBg = useTransform(x, [-120, -60, 0], ['#6C5CE7', '#6C5CE750', 'rgba(108,92,231,0)']);
  const archiveBg = useTransform(x, [-200, -120], ['#EF4444', '#EF444450']);

  return (
    <div className="relative overflow-hidden">
      {/* Background swipe actions */}
      <div className="absolute inset-0 flex">
        <motion.div
          className="flex items-center justify-center gap-1 pr-4"
          style={{ backgroundColor: swipeBg }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onTogglePin(); }}
            className="flex flex-col items-center gap-0.5 text-white px-2"
          >
            <Pin className="size-4" />
            <span className="text-[9px]">{isPinned ? 'Открепить' : 'Закрепить'}</span>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleMute(); }}
            className="flex flex-col items-center gap-0.5 text-white px-2"
          >
            {isMuted ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
            <span className="text-[9px]">{isMuted ? 'Вкл.' : 'Выкл.'}</span>
          </button>
        </motion.div>
        <motion.div
          className="flex items-center justify-center px-4 ml-auto"
          style={{ backgroundColor: archiveBg }}
        >
          <button
            onClick={(e) => { e.stopPropagation(); onToggleArchive(); }}
            className="flex flex-col items-center gap-0.5 text-white"
          >
            <Archive className="size-4" />
            <span className="text-[9px]">Архив</span>
          </button>
        </motion.div>
      </div>

      {/* Foreground chat item */}
      <motion.button
        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors text-left bg-background relative z-10"
        onClick={onClick}
        whileTap={{ scale: 0.98 }}
        style={{ x }}
        drag="x"
        dragConstraints={{ left: -200, right: 0 }}
        dragElastic={0.1}
        onDragEnd={(_, info) => {
          if (info.offset.x < -180) {
            onToggleArchive();
          }
          // Spring back
          x.set(0);
        }}
      >
        {/* Avatar area with online status */}
        <div className="relative shrink-0">
          {chat.type === 'group' ? (
            <div className="relative w-12 h-12">
              <Avatar className="size-9 absolute top-0 left-0 border-2 border-background">
                <AvatarImage src={chat.avatar} alt={chat.name} />
                <AvatarFallback>{chat.name.slice(0, 2)}</AvatarFallback>
              </Avatar>
              {chat.members.length > 1 && (
                <Avatar className="size-8 absolute bottom-0 right-0 border-2 border-background">
                  <AvatarImage
                    src={getUserById(chat.members[1])?.avatar || chat.avatar}
                    alt=""
                  />
                  <AvatarFallback>+</AvatarFallback>
                </Avatar>
              )}
            </div>
          ) : (
            <OnlineStatusAvatar
              avatar={chat.avatar}
              name={chat.name}
              isOnline={isOnline}
              size="md"
            />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              {isPinned && (
                <Pin className="size-3 text-primary shrink-0" />
              )}
              <span className={cn(
                'text-[15px] truncate',
                chat.unreadCount > 0 ? 'font-bold' : 'font-semibold'
              )}>
                {chat.name}
              </span>
              <ChatTypeIcon type={chat.type} />
              {isMuted && <VolumeX className="size-3 text-muted-foreground shrink-0" />}
            </div>
            <span className={cn(
              'text-[13px] shrink-0',
              chat.unreadCount > 0 ? 'text-primary font-medium' : 'text-muted-foreground'
            )}>
              {formatChatTime(chat.lastMessageTime)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 mt-0.5">
            {isTyping ? (
              <TypingIndicator />
            ) : (
              <p className={cn(
                'text-[13px] truncate',
                chat.unreadCount > 0 ? 'text-foreground font-medium' : 'text-muted-foreground'
              )}>
                {truncateText(chat.lastMessage, 40)}
              </p>
            )}
            {chat.unreadCount > 0 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="shrink-0 size-5 rounded-full bg-[#6C5CE7] text-white text-[11px] font-bold flex items-center justify-center"
              >
                {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
              </motion.span>
            )}
          </div>
        </div>
      </motion.button>
    </div>
  );
}

// --------------------------------------------
// Message Bubble with reactions, voice player, swipe-to-reply
// --------------------------------------------
function MessageBubble({
  message,
  isOutgoing,
  senderName,
  messageStatus,
  reactions,
  onAddReaction,
  onRemoveReaction,
  onReply,
  replyingTo,
}: {
  message: Message;
  isOutgoing: boolean;
  senderName?: string;
  messageStatus: MessageStatus;
  reactions: Record<string, { emoji: string; count: number; isOwn: boolean }>;
  onAddReaction: (msgId: string, emoji: ReactionEmoji) => void;
  onRemoveReaction: (msgId: string, emoji: string) => void;
  onReply: (msg: Message, senderName: string) => void;
  replyingTo: string | null;
}) {
  const [showReactions, setShowReactions] = useState(false);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastTapRef = useRef<number>(0);

  const time = new Date(message.timestamp).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Long-press or double-tap to show reaction picker
  const handlePointerDown = () => {
    longPressTimer.current = setTimeout(() => {
      setShowReactions(true);
    }, 400);
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const handleClick = () => {
    const now = Date.now();
    if (now - lastTapRef.current < 300) {
      // Double tap
      setShowReactions(true);
      lastTapRef.current = 0;
    } else {
      lastTapRef.current = now;
    }
  };

  // Swipe to reply
  const x = useMotionValue(0);
  const replyOpacity = useTransform(x, [0, 60], [0, 1]);
  const replyIconX = useTransform(x, [0, 60], [-20, 8]);

  if (message.type === 'system') {
    return (
      <div className="flex justify-center my-3">
        <span className="text-xs text-muted-foreground bg-muted/80 px-3 py-1 rounded-full">
          {message.text}
        </span>
      </div>
    );
  }

  const reactionEntries = Object.values(reactions);
  const isReplyingToThis = replyingTo === message.id;

  return (
    <motion.div
      initial={{ opacity: 0, x: isOutgoing ? 20 : -20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.25, type: 'spring', stiffness: 300, damping: 25 }}
      className={cn('flex w-full mb-1', isOutgoing ? 'justify-end' : 'justify-start')}
    >
      <motion.div
        style={{ x }}
        drag="x"
        dragConstraints={{ left: 0, right: 80 }}
        dragElastic={0.05}
        onDragEnd={(_, info) => {
          if (info.offset.x > 50) {
            onReply(message, senderName || 'Неизвестный');
          }
          x.set(0);
        }}
        className="relative max-w-[75%]"
      >
        {/* Reply indicator on swipe */}
        <motion.div
          style={{ opacity: replyOpacity, x: replyIconX }}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full z-10"
        >
          <div className="size-7 rounded-full bg-primary/10 flex items-center justify-center">
            <Reply className="size-3.5 text-primary" />
          </div>
        </motion.div>

        {/* Highlight if replying to this message */}
        {isReplyingToThis && (
          <motion.div
            layoutId="reply-highlight"
            className="absolute -inset-1 rounded-2xl border-2 border-primary/30 bg-primary/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
        )}

        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onClick={handleClick}
          className={cn(
            'px-3.5 py-2 relative',
            isOutgoing
              ? 'bg-[#6C5CE7] text-white rounded-2xl rounded-br-sm'
              : 'bg-card border border-border rounded-2xl rounded-bl-sm'
          )}
        >
          {/* Reaction picker */}
          <AnimatePresence>
            {showReactions && (
              <ReactionPicker
                onSelect={(emoji) => onAddReaction(message.id, emoji)}
                onClose={() => setShowReactions(false)}
              />
            )}
          </AnimatePresence>

          {/* Sender name for group chats */}
          {senderName && !isOutgoing && (
            <p className="text-[11px] font-semibold text-[#6C5CE7] mb-0.5">{senderName}</p>
          )}

          {/* Image message */}
          {message.type === 'image' && (
            <div className="mb-1.5 rounded-lg overflow-hidden">
              <img
                src={message.text}
                alt="Изображение"
                className="w-full max-w-[240px] rounded-lg object-cover"
                loading="lazy"
              />
            </div>
          )}

          {/* Voice message */}
          {message.type === 'voice' && (
            <div className="mb-1 min-w-[200px]">
              <VoiceMessagePlayer isOutgoing={isOutgoing} />
            </div>
          )}

          {/* Text message */}
          {message.type === 'text' && (
            <p className="text-[14px] leading-relaxed break-words">{message.text}</p>
          )}

          {/* Timestamp with status indicator */}
          <p
            className={cn(
              'text-[10px] mt-1 text-right flex items-center justify-end gap-1',
              isOutgoing ? 'text-white/50' : 'text-muted-foreground'
            )}
          >
            {time}
            {isOutgoing && <MessageStatusIcon status={messageStatus} />}
          </p>
        </div>

        {/* Reaction badges */}
        {reactionEntries.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-0.5 ml-1">
            <AnimatePresence>
              {reactionEntries.map((r) => (
                <ReactionBadge
                  key={r.emoji}
                  emoji={r.emoji}
                  count={r.count}
                  isOwn={r.isOwn}
                  onRemove={() => {
                    if (r.isOwn) onRemoveReaction(message.id, r.emoji);
                  }}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

// --------------------------------------------
// Date Separator
// --------------------------------------------
function DateSeparator({ date }: { date: string }) {
  const d = new Date(date);
  const today = new Date();
  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();

  const label = isToday
    ? 'Сегодня'
    : isYesterday
      ? 'Вчера'
      : d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });

  return (
    <div className="flex justify-center my-3">
      <span className="text-[11px] text-muted-foreground bg-muted/60 px-3 py-1 rounded-full">
        {label}
      </span>
    </div>
  );
}

// --------------------------------------------
// New Messages Divider
// --------------------------------------------
function NewMessagesDivider() {
  return (
    <div className="new-messages-divider px-4 my-2">
      <span className="text-[10px] text-[#6C5CE7] font-semibold whitespace-nowrap px-2">
        Новые сообщения
      </span>
    </div>
  );
}

// --------------------------------------------
// Main Messages Screen
// --------------------------------------------
export function MessagesScreen() {
  const { activeChatId, setActiveChatId, currentUser } = useAppStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [messageText, setMessageText] = useState('');
  const [attachmentPreview, setAttachmentPreview] = useState<string | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [replyingTo, setReplyingTo] = useState<{ message: Message; senderName: string } | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingDuration, setRecordingDuration] = useState(0);
  const recordingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Attachment menu state
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);

  // Toast notification state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sent voice messages (mock - track durations of sent voice messages)
  const [sentVoiceDurations, setSentVoiceDurations] = useState<number[]>([]);

  // Reactions state: messageId -> { emoji -> { emoji, count, isOwn } }
  const [messageReactions, setMessageReactions] = useState<Record<string, Record<string, { emoji: string; count: number; isOwn: boolean }>>>({});

  // Chat list state
  const [pinnedChats, setPinnedChats] = useState<Set<string>>(new Set(['chat-1']));
  const [mutedChats, setMutedChats] = useState<Set<string>>(new Set(['chat-4']));
  const [archivedChats, setArchivedChats] = useState<Set<string>>(new Set());

  const activeChat = chats.find((c) => c.id === activeChatId);
  const chatMessages = activeChatId ? getMessagesByChatId(activeChatId) : [];

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
    !archivedChats.has(chat.id)
  );

  // Sort: pinned first
  const sortedChats = [...filteredChats].sort((a, b) => {
    const aPinned = pinnedChats.has(a.id) ? 0 : 1;
    const bPinned = pinnedChats.has(b.id) ? 0 : 1;
    return aPinned - bPinned;
  });

  // Recording timer effect
  useEffect(() => {
    if (isRecording) {
      recordingIntervalRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);
    } else {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
        recordingIntervalRef.current = null;
      }
    }
    return () => {
      if (recordingIntervalRef.current) clearInterval(recordingIntervalRef.current);
    };
  }, [isRecording]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (activeChatId && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChatId, chatMessages.length, sentVoiceDurations.length]);

  const handleSend = () => {
    if (messageText.trim()) {
      setMessageText('');
      setAttachmentPreview(null);
      setReplyingTo(null);
      setShowEmojiPicker(false);
    }
  };

  const handleAddReaction = useCallback((msgId: string, emoji: ReactionEmoji) => {
    setMessageReactions((prev) => {
      const msgReactions = { ...(prev[msgId] || {}) };
      const existing = msgReactions[emoji];
      if (existing) {
        if (existing.isOwn) {
          // Already reacted — do nothing (use remove instead)
          return prev;
        }
        // Someone else reacted, now we add ours
        msgReactions[emoji] = { emoji, count: existing.count + 1, isOwn: true };
      } else {
        msgReactions[emoji] = { emoji, count: 1, isOwn: true };
      }
      return { ...prev, [msgId]: msgReactions };
    });
  }, []);

  const handleRemoveReaction = useCallback((msgId: string, emoji: string) => {
    setMessageReactions((prev) => {
      const msgReactions = { ...(prev[msgId] || {}) };
      const existing = msgReactions[emoji];
      if (existing && existing.isOwn) {
        if (existing.count <= 1) {
          delete msgReactions[emoji];
        } else {
          msgReactions[emoji] = { emoji, count: existing.count - 1, isOwn: false };
        }
      }
      return { ...prev, [msgId]: msgReactions };
    });
  }, []);

  const handleReply = useCallback((msg: Message, senderName: string) => {
    setReplyingTo({ message: msg, senderName });
  }, []);

  // Get mock message status based on position in conversation
  const getMessageStatus = (msg: Message, idx: number, total: number): MessageStatus => {
    if (msg.senderId !== currentUser.id) return 'read';
    const isOld = idx < total - 3;
    const isRecent = idx >= total - 1;
    if (isOld) return 'read';
    if (isRecent) return 'sent';
    return 'delivered';
  };

  const togglePin = (chatId: string) => {
    setPinnedChats((prev) => {
      const next = new Set(prev);
      if (next.has(chatId)) next.delete(chatId);
      else next.add(chatId);
      return next;
    });
  };

  const toggleMute = (chatId: string) => {
    setMutedChats((prev) => {
      const next = new Set(prev);
      if (next.has(chatId)) next.delete(chatId);
      else next.add(chatId);
      return next;
    });
  };

  const toggleArchive = (chatId: string) => {
    setArchivedChats((prev) => {
      const next = new Set(prev);
      if (next.has(chatId)) next.delete(chatId);
      else next.add(chatId);
      return next;
    });
  };

  // --------------------------------------------
  // Chat List View
  // --------------------------------------------
  if (!activeChatId) {
    return (
      <div className="flex flex-col h-full bg-background page-transition">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border">
          <h1 className="text-xl font-bold">Сообщения</h1>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="rounded-full">
              <Search className="size-5" />
            </Button>
          </div>
        </div>

        {/* Search bar */}
        <div className="px-4 py-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              placeholder="Поиск чатов..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 h-9 rounded-full bg-muted/50 border-0 text-sm"
            />
          </div>
        </div>

        {/* Chat list */}
        <ScrollArea className="flex-1">
          <div>
            {sortedChats.map((chat) => (
              <div key={chat.id}>
                <ChatListItem
                  chat={chat}
                  onClick={() => setActiveChatId(chat.id)}
                  isPinned={pinnedChats.has(chat.id)}
                  isMuted={mutedChats.has(chat.id)}
                  isArchived={archivedChats.has(chat.id)}
                  onTogglePin={() => togglePin(chat.id)}
                  onToggleMute={() => toggleMute(chat.id)}
                  onToggleArchive={() => toggleArchive(chat.id)}
                />
                <Separator className="ml-[72px]" />
              </div>
            ))}
          </div>

          {/* Archived chats */}
          {archivedChats.size > 0 && (
            <div className="px-4 py-2">
              <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                <Archive className="size-4" />
                <span>Архив ({archivedChats.size})</span>
              </button>
            </div>
          )}

          {/* Swipe hint */}
          <div className="px-4 py-3 text-center">
            <p className="text-[11px] text-muted-foreground/60">
              Свайп влево для действий • Двойной тап для реакций
            </p>
          </div>
        </ScrollArea>
      </div>
    );
  }

  // --------------------------------------------
  // Chat View
  // --------------------------------------------

  // Online status for chat header
  const onlineUsers = ['user-2', 'user-4', 'user-12', 'user-15'];
  const isChatOnline = activeChat?.type === 'private' && activeChat.members.some((m) => onlineUsers.includes(m));
  const isChatTyping = activeChatId === 'chat-2';

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Chat header */}
      <div className="flex items-center gap-3 px-3 py-2.5 border-b border-border bg-background/95 backdrop-blur-sm">
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 rounded-full"
          onClick={() => setActiveChatId(null)}
        >
          <ArrowLeft className="size-5" />
        </Button>

        {activeChat && (
          <>
            <OnlineStatusAvatar
              avatar={activeChat.avatar}
              name={activeChat.name}
              isOnline={!!isChatOnline}
              size="sm"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{activeChat.name}</p>
              <p className="text-[11px] text-muted-foreground">
                {isChatTyping ? (
                  <span className="text-[#6C5CE7]">печатает...</span>
                ) : isChatOnline ? (
                  <span className="text-green-500">в сети</span>
                ) : activeChat.type === 'channel' ? (
                  `${activeChat.members.length} подписчиков`
                ) : (
                  `${activeChat.members.length} участников`
                )}
              </p>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Phone className="size-4.5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full">
                <Video className="size-4.5" />
              </Button>
            </div>
          </>
        )}
      </div>

      {/* Messages area */}
      <ScrollArea className="flex-1 px-3 py-2">
        <AnimatePresence>
          {chatMessages.map((msg, idx) => {
            const isOutgoing = msg.senderId === currentUser.id;
            const sender = getUserById(msg.senderId);
            const senderName = sender?.name;

            // Check if we need a date separator
            const showDateSeparator =
              idx === 0 ||
              new Date(msg.timestamp).toDateString() !==
                new Date(chatMessages[idx - 1].timestamp).toDateString();

            const showNewMessagesDivider = idx === 3 && msg.senderId !== currentUser.id;

            return (
              <div key={msg.id}>
                {showDateSeparator && <DateSeparator date={msg.timestamp} />}
                {showNewMessagesDivider && <NewMessagesDivider />}
                <MessageBubble
                  message={msg}
                  isOutgoing={isOutgoing}
                  senderName={
                    activeChat?.type === 'group' && !isOutgoing ? senderName : undefined
                  }
                  messageStatus={getMessageStatus(msg, idx, chatMessages.length)}
                  reactions={messageReactions[msg.id] || {}}
                  onAddReaction={handleAddReaction}
                  onRemoveReaction={handleRemoveReaction}
                  onReply={handleReply}
                  replyingTo={replyingTo?.message.id || null}
                />
              </div>
            );
          })}

          {/* Sent voice messages */}
          {sentVoiceDurations.map((duration, idx) => {
            const voiceMsg: Message = {
              id: `voice-sent-${idx}`,
              chatId: activeChatId || '',
              senderId: currentUser.id,
              text: '🎙️ Голосовое сообщение',
              timestamp: new Date().toISOString(),
              type: 'voice',
            };
            return (
              <MessageBubble
                key={`voice-sent-${idx}`}
                message={voiceMsg}
                isOutgoing={true}
                messageStatus="sent"
                reactions={{}}
                onAddReaction={handleAddReaction}
                onRemoveReaction={handleRemoveReaction}
                onReply={handleReply}
                replyingTo={replyingTo?.message.id || null}
              />
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </ScrollArea>

      {/* Reply preview */}
      <AnimatePresence>
        {replyingTo && (
          <ReplyPreview
            message={replyingTo.message}
            senderName={replyingTo.senderName}
            onClose={() => setReplyingTo(null)}
          />
        )}
      </AnimatePresence>

      {/* Emoji picker */}
      <AnimatePresence>
        {showEmojiPicker && (
          <EmojiPicker
            onSelect={(emoji) => setMessageText((prev) => prev + emoji)}
            onClose={() => setShowEmojiPicker(false)}
          />
        )}
      </AnimatePresence>

      {/* Input area with attachment previews */}
      <div className="border-t border-border bg-background/95 backdrop-blur-sm relative">
        {/* Attachment preview */}
        <AnimatePresence>
          {attachmentPreview && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-3 pt-2 overflow-hidden"
            >
              <div className="relative inline-block">
                <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                  <ImageIcon className="size-6 text-muted-foreground" />
                </div>
                <button
                  onClick={() => setAttachmentPreview(null)}
                  className="absolute -top-1.5 -right-1.5 size-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center"
                >
                  <X className="size-3" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Voice recording UI or normal input */}
        <AnimatePresence mode="wait">
          {isRecording ? (
            <VoiceRecordingUI
              key="recording"
              duration={recordingDuration}
              onCancel={() => {
                setIsRecording(false);
                setRecordingDuration(0);
              }}
              onSend={() => {
                if (recordingDuration > 0) {
                  setSentVoiceDurations((prev) => [...prev, recordingDuration]);
                }
                setIsRecording(false);
                setRecordingDuration(0);
                setReplyingTo(null);
              }}
            />
          ) : (
            <motion.div
              key="input"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="flex items-end gap-2 px-3 py-2"
            >
              {/* Attachment button with menu */}
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 rounded-full"
                  onClick={() => setShowAttachmentMenu(!showAttachmentMenu)}
                >
                  <Paperclip className={cn('size-5 transition-colors', showAttachmentMenu ? 'text-[#6C5CE7]' : 'text-muted-foreground')} />
                </Button>
                <AnimatePresence>
                  {showAttachmentMenu && (
                    <AttachmentMenu
                      onSelect={(type) => {
                        const labels: Record<string, string> = {
                          photo: '📷 Выбор фото...',
                          video: '🎥 Выбор видео...',
                          geo: '📍 Отправка геолокации...',
                          file: '📄 Выбор файла...',
                        };
                        setToastMessage(labels[type] || 'Функция в разработке');
                      }}
                      onClose={() => setShowAttachmentMenu(false)}
                    />
                  )}
                </AnimatePresence>
              </div>

              <div className="flex-1 relative">
                <Input
                  placeholder="Сообщение..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  className="rounded-full bg-muted/50 border-0 h-9 pr-10 text-sm"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-1 top-1/2 -translate-y-1/2 size-7 rounded-full"
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                >
                  <Smile className={cn('size-4 transition-colors', showEmojiPicker ? 'text-[#6C5CE7]' : 'text-muted-foreground')} />
                </Button>
              </div>

              {/* Animated mic / send button */}
              <AnimatePresence mode="wait">
                {messageText.trim() ? (
                  <motion.div
                    key="send"
                    initial={{ scale: 0, rotate: -90, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0, rotate: 90, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <Button
                      size="icon"
                      className="shrink-0 rounded-full size-9 bg-[#6C5CE7] hover:bg-[#5B4BD6]"
                      onClick={handleSend}
                    >
                      <Send className="size-4" />
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="mic"
                    initial={{ scale: 0, rotate: 90, opacity: 0 }}
                    animate={{ scale: 1, rotate: 0, opacity: 1 }}
                    exit={{ scale: 0, rotate: -90, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  >
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 rounded-full"
                      onClick={() => {
                        setIsRecording(true);
                        setRecordingDuration(0);
                      }}
                    >
                      <Mic className="size-5" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toast notification */}
        <AnimatePresence>
          {toastMessage && (
            <ToastNotification
              message={toastMessage}
              onDone={() => setToastMessage(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
