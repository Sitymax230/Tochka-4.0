'use client'

import { motion } from 'framer-motion'
import { MapPin, Droplets, Wind, Eye } from 'lucide-react'
import { cn } from '@/lib/utils'

// ============================================
// Weather Data
// ============================================

const WEATHER_CONDITIONS: Record<string, { gradient: string; iconBg: string }> = {
  'Солнечно': { gradient: 'from-amber-300 via-orange-300 to-rose-300', iconBg: 'bg-amber-300/30' },
  'Облачно': { gradient: 'from-slate-400 via-gray-400 to-slate-500', iconBg: 'bg-gray-300/30' },
  'Дождь': { gradient: 'from-slate-500 via-blue-500 to-indigo-500', iconBg: 'bg-blue-400/30' },
  'Снег': { gradient: 'from-blue-200 via-slate-200 to-white', iconBg: 'bg-blue-100/30' },
  'Гроза': { gradient: 'from-slate-700 via-purple-800 to-slate-900', iconBg: 'bg-purple-400/30' },
}

const FORECAST_HOURS = [
  { hour: '15:00', temp: 5, icon: '⛅', condition: 'Облачно' },
  { hour: '16:00', temp: 4, icon: '🌧️', condition: 'Дождь' },
  { hour: '17:00', temp: 3, icon: '🌧️', condition: 'Дождь' },
]

// ============================================
// Animated Sun Icon
// ============================================

function AnimatedSun() {
  return (
    <div className="relative size-12">
      <motion.div
        className="absolute inset-0 flex items-center justify-center text-3xl"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      >
        ☀️
      </motion.div>
    </div>
  )
}

// ============================================
// Animated Cloud Icon
// ============================================

function AnimatedCloud() {
  return (
    <motion.div
      className="text-3xl"
      animate={{ x: [0, 3, 0, -3, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      ⛅
    </motion.div>
  )
}

// ============================================
// Animated Rain Icon
// ============================================

function AnimatedRain() {
  return (
    <div className="relative">
      <span className="text-3xl">🌧️</span>
      <motion.div
        className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5"
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: [0, 6], opacity: [1, 0] }}
        transition={{ duration: 0.8, repeat: Infinity, ease: 'easeIn' }}
      >
        <span className="text-[8px]">💧</span>
        <span className="text-[8px]">💧</span>
      </motion.div>
    </div>
  )
}

// ============================================
// Get Animated Icon by Condition
// ============================================

function getAnimatedIcon(condition: string) {
  switch (condition) {
    case 'Солнечно': return <AnimatedSun />
    case 'Облачно': return <AnimatedCloud />
    case 'Дождь': return <AnimatedRain />
    default: return <span className="text-3xl">🌤️</span>
  }
}

// ============================================
// Weather Widget Component
// ============================================

export function WeatherWidget() {
  const condition = 'Солнечно'
  const temp = 7
  const feelsLike = 4
  const humidity = 62
  const windSpeed = 3.5
  const visibility = 10
  const style = WEATHER_CONDITIONS[condition] || WEATHER_CONDITIONS['Солнечно']

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="mx-4 mb-2"
    >
      <div className={cn(
        'rounded-2xl p-4 bg-gradient-to-br text-white relative overflow-hidden shadow-lg',
        style.gradient
      )}>
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
        <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-4 -translate-x-4" />

        <div className="relative z-10">
          {/* Top row: city + condition */}
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-1.5 text-white drop-shadow-sm text-xs">
                <MapPin className="size-3" />
                <span>Москва</span>
              </div>
              <p className="text-sm font-medium mt-0.5 text-white drop-shadow-sm">{condition}</p>
            </div>
            <div className={cn('rounded-xl p-2', style.iconBg)}>
              {getAnimatedIcon(condition)}
            </div>
          </div>

          {/* Temperature */}
          <div className="mt-3">
            <span className="text-4xl font-bold text-white drop-shadow-sm">{temp}°</span>
            <span className="text-sm text-white ml-2 drop-shadow-sm">Ощущается {feelsLike}°</span>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-4 mt-4 text-[11px] text-white drop-shadow-sm">
            <span className="flex items-center gap-1">
              <Droplets className="size-3" /> {humidity}%
            </span>
            <span className="flex items-center gap-1">
              <Wind className="size-3" /> {windSpeed} м/с
            </span>
            <span className="flex items-center gap-1">
              <Eye className="size-3" /> {visibility} км
            </span>
          </div>

          {/* Hourly Forecast */}
          <div className="flex items-center gap-4 mt-4 pt-3 border-t border-white/20">
            {FORECAST_HOURS.map((h, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-[11px] text-white drop-shadow-sm">{h.hour}</span>
                <span className="text-sm">{h.icon}</span>
                <span className="text-xs font-medium text-white drop-shadow-sm">{h.temp}°</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
