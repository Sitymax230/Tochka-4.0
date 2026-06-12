'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  QrCode,
  Share2,
  Copy,
  Download,
  User,
  Check,
} from 'lucide-react'
import { useAppStore } from '@/stores/app-store'
import { cn, getKodexLevelColor } from '@/lib/utils-tochka'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'

// ============================================
// QR Code Profile Screen
// ============================================

function QRCodeSVG({ size = 200, color = '#6C5CE7' }: { size?: number; color?: string }) {
  // Generate a deterministic QR-like pattern based on the app name
  const modules = 21
  const cellSize = size / modules

  // Create QR pattern with finder patterns
  const grid: boolean[][] = Array.from({ length: modules }, () =>
    Array.from({ length: modules }, () => false)
  )

  // Add finder patterns (3 corners)
  const addFinderPattern = (row: number, col: number) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        if (r === 0 || r === 6 || c === 0 || c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)) {
          if (row + r < modules && col + c < modules) {
            grid[row + r][col + c] = true
          }
        }
      }
    }
  }

  addFinderPattern(0, 0)
  addFinderPattern(0, modules - 7)
  addFinderPattern(modules - 7, 0)

  // Add data modules (deterministic pseudo-random pattern)
  const seed = 'tochka-4-0'
  let hash = 0
  for (let i = 0; i < seed.length; i++) {
    hash = ((hash << 5) - hash + seed.charCodeAt(i)) | 0
  }

  for (let r = 0; r < modules; r++) {
    for (let c = 0; c < modules; c++) {
      // Skip finder pattern areas
      if ((r < 8 && c < 8) || (r < 8 && c >= modules - 8) || (r >= modules - 8 && c < 8)) continue
      // Pseudo-random data
      const val = Math.abs(Math.sin(r * 17 + c * 31 + hash)) > 0.45
      grid[r][c] = val
    }
  }

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      {/* Background */}
      <rect width={size} height={size} fill="white" rx="8" />

      {/* QR modules */}
      {grid.map((row, r) =>
        row.map((cell, c) =>
          cell ? (
            <rect
              key={`qr-${r}-${c}`}
              x={c * cellSize}
              y={r * cellSize}
              width={cellSize}
              height={cellSize}
              fill={color}
              rx={cellSize * 0.15}
            />
          ) : null
        )
      )}

      {/* Center logo area */}
      <rect
        x={size / 2 - 20}
        y={size / 2 - 20}
        width={40}
        height={40}
        fill="white"
        rx="8"
      />
      <text
        x={size / 2}
        y={size / 2 + 7}
        textAnchor="middle"
        fontSize="22"
        fontWeight="900"
        fill={color}
      >
        Т
      </text>
    </svg>
  )
}

export function QRProfileScreen() {
  const { qrProfileOpen, setQRProfileOpen, currentUser } = useAppStore()
  const [copied, setCopied] = useState(false)

  const profileUrl = `tochka.app/@${currentUser?.username ?? 'user'}`

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(`https://${profileUrl}`).then(() => {
      setCopied(true)
      toast.success('Ссылка скопирована!')
      setTimeout(() => setCopied(false), 2000)
    }).catch(() => {
      toast.info('Ссылка: ' + profileUrl)
    })
  }

  const handleShare = () => {
    toast.info('Поделиться профилем — скоро доступно!')
  }

  return (
    <AnimatePresence>
      {qrProfileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setQRProfileOpen(false)}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-background rounded-3xl p-6 mx-4 w-full max-w-sm shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#6C5CE7]" />
                <h2 className="text-lg font-bold">QR-код профиля</h2>
              </div>
              <button
                onClick={() => setQRProfileOpen(false)}
                className="w-8 h-8 rounded-full bg-muted/50 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Profile info */}
            <div className="flex items-center gap-3 mb-5 p-3 rounded-xl bg-muted/30">
              <Avatar className="size-12">
                <AvatarImage src={currentUser?.avatar ?? ''} alt={currentUser?.name ?? ''} />
                <AvatarFallback>{(currentUser?.name ?? 'U').slice(0, 2).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-sm">{currentUser?.name ?? 'Пользователь'}</p>
                <p className="text-xs text-muted-foreground">@{currentUser?.username ?? 'user'}</p>
              </div>
              <Badge style={{
                backgroundColor: `${getKodexLevelColor(currentUser?.kodexLevel ?? 1)}15`,
                color: getKodexLevelColor(currentUser?.kodexLevel ?? 1),
              }} className="text-[9px]">
                {currentUser?.kodexLevelName ?? 'Новичок'}
              </Badge>
            </div>

            {/* QR Code */}
            <div className="flex justify-center mb-5">
              <div className="p-4 rounded-2xl bg-white shadow-inner border border-border">
                <QRCodeSVG size={200} />
              </div>
            </div>

            {/* Profile URL */}
            <div className="flex items-center gap-2 mb-4 p-3 rounded-xl bg-muted/30">
              <User className="w-4 h-4 text-muted-foreground shrink-0" />
              <span className="text-sm text-muted-foreground flex-1 truncate">{profileUrl}</span>
              <button
                onClick={handleCopyLink}
                className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center hover:bg-muted transition-colors"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </button>
            </div>

            {/* Action buttons */}
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4 mr-2" />
                Поделиться
              </Button>
              <Button
                className="flex-1 bg-[#6C5CE7] hover:bg-[#5a4bd4] text-white"
                onClick={handleCopyLink}
              >
                {copied ? (
                  <><Check className="w-4 h-4 mr-2" />Скопировано</>
                ) : (
                  <><Copy className="w-4 h-4 mr-2" />Копировать</>
                )}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
