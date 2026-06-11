'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
// Typing Indicator
// --------------------------------------------
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-3 py-1.5">
      <span className="text-[11px] text-primary font-medium">печатает</span>
      <div className="flex items-center gap-[3px]">
        <span className="typing-dot" style={{ animationDelay: '0s' }} />
        <span className="typing-dot" style={{ animationDelay: '0.2s' }} />
        <span className="typing-dot" style={{ animationDelay: '0.4s' }} />
      </div>
    </div>
  );
}

// --------------------------------------------
// Chat List Item
// --------------------------------------------
function ChatListItem({ chat, onClick }: { chat: Chat; onClick: () => void }) {
  // Mock online status based on user ID
  const onlineUsers = ['user-2', 'user-4', 'user-12', 'user-15'];
  const isOnline = chat.type === 'private' && onlineUsers.includes(chat.members[0]);

  // Mock typing state
  const typingChatIds = ['chat-2'];
  const isTyping = typingChatIds.includes(chat.id);

  return (
    <motion.button
      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-accent/50 transition-colors text-left"
      onClick={onClick}
      whileTap={{ scale: 0.98 }}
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
            <span className="text-[15px] font-semibold truncate">{chat.name}</span>
            <ChatTypeIcon type={chat.type} />
          </div>
          <span className="text-[13px] text-muted-foreground shrink-0">
            {formatChatTime(chat.lastMessageTime)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2 mt-0.5">
          {isTyping ? (
            <TypingIndicator />
          ) : (
            <p className="text-[13px] text-muted-foreground truncate">
              {truncateText(chat.lastMessage, 40)}
            </p>
          )}
          {chat.unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="shrink-0 size-5 rounded-full bg-primary text-primary-foreground text-[11px] font-bold flex items-center justify-center"
            >
              {chat.unreadCount > 99 ? '99+' : chat.unreadCount}
            </motion.span>
          )}
        </div>
      </div>
    </motion.button>
  );
}

// --------------------------------------------
// Message Bubble with enhanced animations
// --------------------------------------------
function MessageBubble({
  message,
  isOutgoing,
  senderName,
}: {
  message: Message;
  isOutgoing: boolean;
  senderName?: string;
}) {
  const time = new Date(message.timestamp).toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
  });

  if (message.type === 'system') {
    return (
      <div className="flex justify-center my-3">
        <span className="text-xs text-muted-foreground bg-muted/80 px-3 py-1 rounded-full">
          {message.text}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: isOutgoing ? 20 : -20, scale: 0.95 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ duration: 0.25, type: 'spring', stiffness: 300, damping: 25 }}
      className={cn('flex w-full mb-1', isOutgoing ? 'justify-end' : 'justify-start')}
    >
      <div
        className={cn(
          'max-w-[75%] px-3.5 py-2',
          isOutgoing
            ? 'bg-primary text-primary-foreground rounded-2xl rounded-br-sm'
            : 'bg-card border border-border rounded-2xl rounded-bl-sm'
        )}
      >
        {/* Sender name for group chats */}
        {senderName && !isOutgoing && (
          <p className="text-[11px] font-semibold text-primary mb-0.5">{senderName}</p>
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
          <div className="flex items-center gap-2 mb-1">
            <div className="size-7 rounded-full bg-primary-foreground/20 flex items-center justify-center">
              <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="flex gap-[2px] items-end h-4">
              {Array.from({ length: 20 }).map((_, i) => (
                <div
                  key={`voice-bar-${i}`}
                  className={cn(
                    'w-[2px] rounded-full',
                    isOutgoing ? 'bg-primary-foreground/60' : 'bg-primary/40'
                  )}
                  style={{ height: `${Math.random() * 12 + 4}px` }}
                />
              ))}
            </div>
            <span className="text-[10px] opacity-60">0:12</span>
          </div>
        )}

        {/* Text message */}
        {(message.type === 'text' || message.type === 'image') && message.type === 'text' && (
          <p className="text-[14px] leading-relaxed break-words">{message.text}</p>
        )}

        {/* Timestamp with read indicator */}
        <p
          className={cn(
            'text-[10px] mt-1 text-right flex items-center justify-end gap-1',
            isOutgoing ? 'text-primary-foreground/50' : 'text-muted-foreground'
          )}
        >
          {time}
          {isOutgoing && (
            <CheckCheck className="size-3" />
          )}
        </p>
      </div>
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
      <span className="text-[10px] text-primary font-semibold whitespace-nowrap px-2">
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
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find((c) => c.id === activeChatId);
  const chatMessages = activeChatId ? getMessagesByChatId(activeChatId) : [];

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Auto-scroll to bottom when opening a chat or sending a message
  useEffect(() => {
    if (activeChatId && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeChatId, chatMessages.length]);

  const handleSend = () => {
    if (messageText.trim()) {
      setMessageText('');
      setAttachmentPreview(null);
    }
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
          <Button variant="ghost" size="icon" className="rounded-full">
            <Search className="size-5" />
          </Button>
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
            {filteredChats.map((chat) => (
              <div key={chat.id}>
                <ChatListItem
                  chat={chat}
                  onClick={() => setActiveChatId(chat.id)}
                />
                <Separator className="ml-[72px]" />
              </div>
            ))}
          </div>

          {/* Swipe hint */}
          <div className="px-4 py-3 text-center">
            <p className="text-[11px] text-muted-foreground/60">
              Свайп влево для действий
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
  // Mock: some chats show typing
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
                  <span className="text-primary">печатает...</span>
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

            // Show "new messages" divider before the first unread message
            // (mock: show before message index 3)
            const showNewMessagesDivider = idx === 3 && !msg.read;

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
                />
              </div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </ScrollArea>

      {/* Input area with attachment previews */}
      <div className="border-t border-border bg-background/95 backdrop-blur-sm">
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

        <div className="flex items-end gap-2 px-3 py-2">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 rounded-full"
            onClick={() => setAttachmentPreview(attachmentPreview ? null : 'image')}
          >
            <Paperclip className="size-5" />
          </Button>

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
          </div>

          {messageText.trim() ? (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <Button
                size="icon"
                className="shrink-0 rounded-full size-9"
                onClick={handleSend}
              >
                <Send className="size-4" />
              </Button>
            </motion.div>
          ) : (
            <Button variant="ghost" size="icon" className="shrink-0 rounded-full">
              <Mic className="size-5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
