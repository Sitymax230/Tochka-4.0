'use client'

import { Home, Map, PlusCircle, MessageCircle, User } from 'lucide-react'

interface PlaceholderProps {
  icon: React.ElementType
  title: string
  description: string
  gradient?: string
}

function PlaceholderScreen({ icon: Icon, title, description, gradient = 'from-primary/10 to-primary/5' }: PlaceholderProps) {
  return (
    <div className={`flex-1 flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] bg-gradient-to-b ${gradient} page-transition`}>
      <div className="tochka-gradient p-4 rounded-2xl mb-4 shadow-lg">
        <Icon className="size-8 text-white" />
      </div>
      <h2 className="text-xl font-bold text-foreground mb-2">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
      <div className="mt-3 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-medium">
        В разработке
      </div>
    </div>
  )
}

export function HomeFeed() {
  return <PlaceholderScreen icon={Home} title="Главная" description="Лента постов, сторис и клипов" gradient="from-primary/5 to-transparent" />
}

export function MapScreen() {
  return <PlaceholderScreen icon={Map} title="Карта" description="Геостори, маячки, встречи и задания" gradient="from-emerald-500/5 to-transparent" />
}

export function CreateContent() {
  return <PlaceholderScreen icon={PlusCircle} title="Создать" description="Новый пост, клип, аудио или история" gradient="from-primary/5 to-transparent" />
}

export function MessagesScreen() {
  return <PlaceholderScreen icon={MessageCircle} title="Сообщения" description="Чаты, каналы и групповые беседы" gradient="from-blue-500/5 to-transparent" />
}

export function ProfileScreen() {
  return <PlaceholderScreen icon={User} title="Профиль" description="Ваш профиль, Кодекс и достижения" gradient="from-purple-500/5 to-transparent" />
}
