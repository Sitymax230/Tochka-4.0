// ============================================
// TOCHKA (Точка) - Comprehensive Mock Data
// All text in Russian, realistic content
// ============================================

// --------------------------------------------
// Users (15+)
// --------------------------------------------
export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  kodexLevel: number;
  kodexLevelName: 'Новичок' | 'Активист' | 'Мастер' | 'Эксперт' | 'Легенда';
  kodexPoints: number;
  badges: string[];
  followers: number;
  following: number;
  bio: string;
  isBeaconActive: boolean;
  interests: string[];
}

export const users: User[] = [
  {
    id: 'user-1',
    name: 'Алексей Петров',
    username: 'alexey_p',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
    kodexLevel: 3,
    kodexLevelName: 'Мастер',
    kodexPoints: 2450,
    badges: ['early_adopter', 'content_creator', 'beacon_pioneer'],
    followers: 1234,
    following: 567,
    bio: 'Создатель контента | Фотограф | Москва 📍',
    isBeaconActive: true,
    interests: ['фото', 'путешествия', 'технологии', 'музыка'],
  },
  {
    id: 'user-2',
    name: 'Мария Иванова',
    username: 'masha_iva',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария',
    kodexLevel: 4,
    kodexLevelName: 'Эксперт',
    kodexPoints: 5800,
    badges: ['early_adopter', 'top_clips', 'audio_star', 'community_leader'],
    followers: 15400,
    following: 892,
    bio: 'Видеоблогер 🎬 | Рассказываю про дизайн и жизнь | СПб 🌉',
    isBeaconActive: false,
    interests: ['видео', 'дизайн', 'лайфстайл', 'клипы'],
  },
  {
    id: 'user-3',
    name: 'Дмитрий Козлов',
    username: 'dim_kozlov',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
    kodexLevel: 2,
    kodexLevelName: 'Активист',
    kodexPoints: 870,
    badges: ['task_master'],
    followers: 342,
    following: 210,
    bio: 'Разработчик | Гик | Казань 🏗️',
    isBeaconActive: true,
    interests: ['программирование', 'игры', 'наука'],
  },
  {
    id: 'user-4',
    name: 'Елена Смирнова',
    username: 'elena_smile',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена',
    kodexLevel: 5,
    kodexLevelName: 'Легенда',
    kodexPoints: 12500,
    badges: ['early_adopter', 'top_clips', 'audio_star', 'community_leader', 'legend'],
    followers: 87300,
    following: 312,
    bio: 'Подкастер 🎙️ | Пишу о психологии | 100K скоро ✨',
    isBeaconActive: true,
    interests: ['психология', 'подкасты', 'книги', 'медитация'],
  },
  {
    id: 'user-5',
    name: 'Артём Волков',
    username: 'artem_volk',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём',
    kodexLevel: 3,
    kodexLevelName: 'Мастер',
    kodexPoints: 3100,
    badges: ['content_creator', 'geo_explorer'],
    followers: 4200,
    following: 445,
    bio: 'Стрит-фотограф 📸 | Беру город в кадр | Екатеринбург',
    isBeaconActive: false,
    interests: ['фото', 'уличная съёмка', 'город', 'архитектура'],
  },
  {
    id: 'user-6',
    name: 'Анна Кузнецова',
    username: 'anna_kuz',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна',
    kodexLevel: 1,
    kodexLevelName: 'Новичок',
    kodexPoints: 150,
    badges: [],
    followers: 45,
    following: 120,
    bio: 'Новенькая тут 😊 | Краснодар 🌞',
    isBeaconActive: false,
    interests: ['музыка', 'кино', 'еда'],
  },
  {
    id: 'user-7',
    name: 'Игорь Новиков',
    username: 'igor_novikov',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
    kodexLevel: 4,
    kodexLevelName: 'Эксперт',
    kodexPoints: 6200,
    badges: ['content_creator', 'beacon_pioneer', 'shop_owner'],
    followers: 9800,
    following: 234,
    bio: 'Предприниматель 💼 | Мой магазин в Точке | Новосибирск',
    isBeaconActive: true,
    interests: ['бизнес', 'стартапы', 'маркетинг', 'книги'],
  },
  {
    id: 'user-8',
    name: 'Ольга Попова',
    username: 'olya_popova',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга',
    kodexLevel: 3,
    kodexLevelName: 'Мастер',
    kodexPoints: 2800,
    badges: ['audio_star', 'content_creator'],
    followers: 6100,
    following: 380,
    bio: 'Музыкант 🎵 | Пишу песни | Нижний Новгород',
    isBeaconActive: false,
    interests: ['музыка', 'песни', 'концерты', 'гитара'],
  },
  {
    id: 'user-9',
    name: 'Сергей Морозов',
    username: 'sergey_moroz',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Сергей',
    kodexLevel: 2,
    kodexLevelName: 'Активист',
    kodexPoints: 620,
    badges: ['task_master'],
    followers: 189,
    following: 340,
    bio: 'Спортсмен 🏋️ | Фитнес и мотивация | Самара',
    isBeaconActive: true,
    interests: ['спорт', 'фитнес', 'здоровье', 'мотивация'],
  },
  {
    id: 'user-10',
    name: 'Наталья Лебедева',
    username: 'nat_lebedeva',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Наталья',
    kodexLevel: 3,
    kodexLevelName: 'Мастер',
    kodexPoints: 1950,
    badges: ['geo_explorer', 'content_creator'],
    followers: 3700,
    following: 290,
    bio: 'Тревел-блог 🌍 | Была в 30 странах | Ростов-на-Дону',
    isBeaconActive: false,
    interests: ['путешествия', 'фото', 'еда', 'культура'],
  },
  {
    id: 'user-11',
    name: 'Кирилл Соколов',
    username: 'kirill_sok',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Кирилл',
    kodexLevel: 2,
    kodexLevelName: 'Активист',
    kodexPoints: 950,
    badges: ['duel_winner'],
    followers: 560,
    following: 410,
    bio: 'Снимаю клипы 📱 | Дуэли и ремиксы | Воронеж',
    isBeaconActive: true,
    interests: ['клипы', 'юмор', 'тренды', 'челленджи'],
  },
  {
    id: 'user-12',
    name: 'Виктория Федорова',
    username: 'vika_fed',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория',
    kodexLevel: 5,
    kodexLevelName: 'Легенда',
    kodexPoints: 15000,
    badges: ['early_adopter', 'top_clips', 'community_leader', 'legend', 'beacon_pioneer'],
    followers: 120000,
    following: 98,
    bio: 'Легенда Точки ⭐ | Первый миллион клипов | Москва',
    isBeaconActive: true,
    interests: ['клипы', 'тренды', 'мода', 'бьюти'],
  },
  {
    id: 'user-13',
    name: 'Павел Егоров',
    username: 'pavel_egorov',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Павел',
    kodexLevel: 1,
    kodexLevelName: 'Новичок',
    kodexPoints: 80,
    badges: [],
    followers: 23,
    following: 78,
    bio: 'Начинающий блогер | Учу языки 🌐',
    isBeaconActive: false,
    interests: ['языки', 'учёба', 'аниме'],
  },
  {
    id: 'user-14',
    name: 'Дарья Тарасова',
    username: 'dasha_taras',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья',
    kodexLevel: 4,
    kodexLevelName: 'Эксперт',
    kodexPoints: 7200,
    badges: ['content_creator', 'audio_star', 'shop_owner'],
    followers: 22500,
    following: 156,
    bio: 'Арт-директор 🎨 | Магазин мерча | Челябинск',
    isBeaconActive: false,
    interests: ['дизайн', 'арт', 'мерч', 'иллюстрации'],
  },
  {
    id: 'user-15',
    name: 'Руслан Гилязов',
    username: 'ruslan_gil',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Руслан',
    kodexLevel: 3,
    kodexLevelName: 'Мастер',
    kodexPoints: 2100,
    badges: ['geo_explorer', 'beacon_pioneer'],
    followers: 2800,
    following: 540,
    bio: 'Киберспорт 🎮 | Стримлю матчи | Казань',
    isBeaconActive: true,
    interests: ['киберспорт', 'игры', 'стримы', 'технологии'],
  },
  {
    id: 'user-16',
    name: 'Валерия Орлова',
    username: 'lera_orlova',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Валерия',
    kodexLevel: 2,
    kodexLevelName: 'Активист',
    kodexPoints: 730,
    badges: ['task_master', 'content_creator'],
    followers: 890,
    following: 310,
    bio: 'Фуд-блог 🍕 | Рецепты и рестораны | Сочи',
    isBeaconActive: false,
    interests: ['еда', 'рецепты', 'рестораны', 'вино'],
  },
];

// --------------------------------------------
// Stories (8+)
// --------------------------------------------
export interface Story {
  id: string;
  userId: string;
  viewed: boolean;
  timestamp: string;
}

export const stories: Story[] = [
  { id: 'story-1', userId: 'user-2', viewed: false, timestamp: '2025-03-04T09:15:00Z' },
  { id: 'story-2', userId: 'user-4', viewed: false, timestamp: '2025-03-04T08:30:00Z' },
  { id: 'story-3', userId: 'user-5', viewed: false, timestamp: '2025-03-04T07:45:00Z' },
  { id: 'story-4', userId: 'user-8', viewed: true, timestamp: '2025-03-04T06:20:00Z' },
  { id: 'story-5', userId: 'user-12', viewed: false, timestamp: '2025-03-04T10:00:00Z' },
  { id: 'story-6', userId: 'user-9', viewed: true, timestamp: '2025-03-04T05:10:00Z' },
  { id: 'story-7', userId: 'user-14', viewed: false, timestamp: '2025-03-04T11:30:00Z' },
  { id: 'story-8', userId: 'user-15', viewed: false, timestamp: '2025-03-04T12:00:00Z' },
  { id: 'story-9', userId: 'user-1', viewed: true, timestamp: '2025-03-04T04:00:00Z' },
];

// --------------------------------------------
// Posts (10+)
// --------------------------------------------
export interface Post {
  id: string;
  userId: string;
  text: string;
  images: string[];
  reactions: {
    fire: number;
    laugh: number;
    heart: number;
    hundred: number;
    handshake: number;
  };
  commentsCount: number;
  sharesCount: number;
  timestamp: string;
  geoTag?: string;
  tags: string[];
  isAdultContent?: boolean;
}

export const posts: Post[] = [
  {
    id: 'post-1',
    userId: 'user-1',
    text: 'Утро в Москве никогда не надоедает 🌇 Каждый раз нахожу новые ракурсы для съёмки. Сегодня решил пофоткать с высоты — вид обалденный!',
    images: ['https://picsum.photos/seed/post1a/600/400', 'https://picsum.photos/seed/post1b/600/400'],
    reactions: { fire: 45, laugh: 3, heart: 28, hundred: 12, handshake: 5 },
    commentsCount: 18,
    sharesCount: 7,
    timestamp: '2025-03-04T08:30:00Z',
    geoTag: 'Москва, Россия',
    tags: ['фото', 'утро', 'Москва'],
  },
  {
    id: 'post-2',
    userId: 'user-2',
    text: 'Новый клип уже в разделе «Клипы»! 🎬 Снимали весь день с командой. Думала, что не успею смонтировать, но результат стоит каждой минуты. Заходите смотреть!',
    images: ['https://picsum.photos/seed/post2/600/400'],
    reactions: { fire: 89, laugh: 12, heart: 67, hundred: 34, handshake: 8 },
    commentsCount: 42,
    sharesCount: 23,
    timestamp: '2025-03-04T07:15:00Z',
    tags: ['клипы', 'съёмка', 'творчество'],
    isAdultContent: true,
  },
  {
    id: 'post-3',
    userId: 'user-4',
    text: 'Выпуск подкаста «Внутри себя» уже доступен в разделе Аудио! 🎙️ Сегодня говорим о том, как справляться с выгоранием. Спойлер: иногда нужно просто остановиться.',
    images: [],
    reactions: { fire: 156, laugh: 5, heart: 203, hundred: 45, handshake: 67 },
    commentsCount: 89,
    sharesCount: 34,
    timestamp: '2025-03-04T06:00:00Z',
    tags: ['подкаст', 'психология', 'выгорание'],
  },
  {
    id: 'post-4',
    userId: 'user-5',
    text: 'Уличная фотография — это про моменты, которые больше не повторятся 📸 Поймал вот этот кадр на Арбате. Старик играл на скрипке, а вокруг него танцевали голуби.',
    images: ['https://picsum.photos/seed/post4/600/400', 'https://picsum.photos/seed/post4b/600/400', 'https://picsum.photos/seed/post4c/600/400'],
    reactions: { fire: 78, laugh: 2, heart: 95, hundred: 23, handshake: 11 },
    commentsCount: 31,
    sharesCount: 19,
    timestamp: '2025-03-04T05:45:00Z',
    geoTag: 'Арбат, Москва',
    tags: ['стритфото', 'моменты', 'Арбат'],
  },
  {
    id: 'post-5',
    userId: 'user-7',
    text: 'Открыл свой магазин в Точке! 🛍️ Теперь мерч с моими дизайнами можно купить прямо здесь, в разделе Магазин. Первые 10 покупателей — скидка 20%!',
    images: ['https://picsum.photos/seed/post5/600/400'],
    reactions: { fire: 234, laugh: 8, heart: 156, hundred: 67, handshake: 45 },
    commentsCount: 76,
    sharesCount: 52,
    timestamp: '2025-03-04T04:30:00Z',
    tags: ['магазин', 'мерч', 'скидки', 'дизайн'],
  },
  {
    id: 'post-6',
    userId: 'user-10',
    text: 'Третья неделя в Азии 🌏 Вьетнам поразил кухней — фо на завтрак, бань ми на обед, и всё это за копейки. Кто-нибудь был? Делитесь впечатлениями!',
    images: ['https://picsum.photos/seed/post6a/600/400', 'https://picsum.photos/seed/post6b/600/400'],
    reactions: { fire: 56, laugh: 14, heart: 89, hundred: 8, handshake: 23 },
    commentsCount: 37,
    sharesCount: 11,
    timestamp: '2025-03-03T18:00:00Z',
    geoTag: 'Ханой, Вьетнам',
    tags: ['путешествия', 'Вьетнам', 'еда'],
  },
  {
    id: 'post-7',
    userId: 'user-9',
    text: 'День 30 челленджа 💪 Ни разу не пропустил тренировку! Кто со мной на следующий месяц? Ставьте 🔥 если готовы!',
    images: ['https://picsum.photos/seed/post7/600/400'],
    reactions: { fire: 312, laugh: 5, heart: 45, hundred: 89, handshake: 34 },
    commentsCount: 53,
    sharesCount: 28,
    timestamp: '2025-03-03T16:20:00Z',
    tags: ['спорт', 'челлендж', 'мотивация', 'фитнес'],
  },
  {
    id: 'post-8',
    userId: 'user-15',
    text: 'Только что закончился матч — это было НЕЧТО! 🎮 Овертайм, решающий раунд, и наша команда выхватила победу! Горд быть частью этого ростера.',
    images: [],
    reactions: { fire: 167, laugh: 23, heart: 34, hundred: 78, handshake: 12 },
    commentsCount: 45,
    sharesCount: 15,
    timestamp: '2025-03-03T22:30:00Z',
    tags: ['киберспорт', 'победа', 'турнир'],
    isAdultContent: true,
  },
  {
    id: 'post-9',
    userId: 'user-14',
    text: 'Новая коллекция иллюстраций готова 🎨 Работала над ней три месяца. Каждая картинка — это эмоция, которую трудно описать словами. Смотрите в карусели!',
    images: ['https://picsum.photos/seed/post9a/600/400', 'https://picsum.photos/seed/post9b/600/400', 'https://picsum.photos/seed/post9c/600/400', 'https://picsum.photos/seed/post9d/600/400'],
    reactions: { fire: 198, laugh: 3, heart: 267, hundred: 56, handshake: 34 },
    commentsCount: 61,
    sharesCount: 42,
    timestamp: '2025-03-03T14:00:00Z',
    tags: ['иллюстрации', 'арт', 'коллекция'],
  },
  {
    id: 'post-10',
    userId: 'user-16',
    text: 'Рецепт дня: хачапури по-аджарски 🧀 Лодочка из теста, сулугуни, масло — и духовка сделает своё дело. Рецепт в карусели, сохраняйте!',
    images: ['https://picsum.photos/seed/post10a/600/400', 'https://picsum.photos/seed/post10b/600/400'],
    reactions: { fire: 89, laugh: 7, heart: 145, hundred: 23, handshake: 12 },
    commentsCount: 29,
    sharesCount: 67,
    timestamp: '2025-03-03T11:30:00Z',
    tags: ['рецепт', 'еда', 'хачапури', 'готовка'],
  },
  {
    id: 'post-11',
    userId: 'user-3',
    text: 'Наконец-то доделал свой пет-проект! 🚀 Приложение для трекинга привычек на React Native. Открытый код — ссылка в профиле. Буду рад фидбеку!',
    images: ['https://picsum.photos/seed/post11/600/400'],
    reactions: { fire: 56, laugh: 2, heart: 34, hundred: 23, handshake: 18 },
    commentsCount: 22,
    sharesCount: 9,
    timestamp: '2025-03-03T09:00:00Z',
    tags: ['разработка', 'петпроект', 'ReactNative', 'опенсорс'],
  },
  {
    id: 'post-12',
    userId: 'user-8',
    text: '🎤 Записала новый трек! Акустическая версия — только голос и гитара. Послушайте в разделе Аудио и скажите, как вам? Каждое мнение важно ❤️',
    images: ['https://picsum.photos/seed/post12/600/400'],
    reactions: { fire: 78, laugh: 1, heart: 123, hundred: 15, handshake: 9 },
    commentsCount: 34,
    sharesCount: 18,
    timestamp: '2025-03-02T20:00:00Z',
    tags: ['музыка', 'акустика', 'новый_трек'],
  },
];

// --------------------------------------------
// Clips (8+)
// --------------------------------------------
export interface Clip {
  id: string;
  userId: string;
  description: string;
  thumbnailUrl: string;
  musicTrack: string;
  reactions: {
    fire: number;
    laugh: number;
    heart: number;
    hundred: number;
    handshake: number;
  };
  commentsCount: number;
  sharesCount: number;
  isDuel?: boolean;
  isRemix?: boolean;
}

export const clips: Clip[] = [
  {
    id: 'clip-1',
    userId: 'user-2',
    description: 'Как я снимаю клипы 🎬 За кулисами',
    thumbnailUrl: 'https://picsum.photos/seed/clip1/400/700',
    musicTrack: 'Скриптонит — Цепи',
    reactions: { fire: 2340, laugh: 567, heart: 1890, hundred: 456, handshake: 123 },
    commentsCount: 89,
    sharesCount: 67,
  },
  {
    id: 'clip-2',
    userId: 'user-12',
    description: 'Новый танец 🔥 Повторяй за мной!',
    thumbnailUrl: 'https://picsum.photos/seed/clip2/400/700',
    musicTrack: 'Miyagi & Andy Panda — Патрон',
    reactions: { fire: 15600, laugh: 890, heart: 12300, hundred: 3400, handshake: 567 },
    commentsCount: 456,
    sharesCount: 234,
  },
  {
    id: 'clip-3',
    userId: 'user-11',
    description: 'Дуэль! Кто лучше? Голосуй 👇',
    thumbnailUrl: 'https://picsum.photos/seed/clip3/400/700',
    musicTrack: 'Instasamka — За деньги да',
    reactions: { fire: 4500, laugh: 1200, heart: 2300, hundred: 890, handshake: 345 },
    commentsCount: 234,
    sharesCount: 156,
    isDuel: true,
  },
  {
    id: 'clip-4',
    userId: 'user-11',
    description: 'Ремикс клипа @vika_fed 🔄 Моя версия!',
    thumbnailUrl: 'https://picsum.photos/seed/clip4/400/700',
    musicTrack: 'OBLADAET — GOSSIP',
    reactions: { fire: 1200, laugh: 345, heart: 890, hundred: 234, handshake: 78 },
    commentsCount: 56,
    sharesCount: 34,
    isRemix: true,
  },
  {
    id: 'clip-5',
    userId: 'user-9',
    description: 'Тренировка дня 💪 100 отжиманий!',
    thumbnailUrl: 'https://picsum.photos/seed/clip5/400/700',
    musicTrack: 'Motivation Mix — Energy Beat',
    reactions: { fire: 3400, laugh: 123, heart: 567, hundred: 1200, handshake: 234 },
    commentsCount: 78,
    sharesCount: 45,
  },
  {
    id: 'clip-6',
    userId: 'user-16',
    description: 'Рецепт за 30 секунд 🍳 Паста карбонара',
    thumbnailUrl: 'https://picsum.photos/seed/clip6/400/700',
    musicTrack: 'Lofi Cooking Beat',
    reactions: { fire: 890, laugh: 67, heart: 1450, hundred: 123, handshake: 89 },
    commentsCount: 34,
    sharesCount: 89,
  },
  {
    id: 'clip-7',
    userId: 'user-14',
    description: 'Скоростная иллюстрация 🎨 От наброска до финала',
    thumbnailUrl: 'https://picsum.photos/seed/clip7/400/700',
    musicTrack: 'Chillhop — Midnight',
    reactions: { fire: 2100, laugh: 34, heart: 3400, hundred: 567, handshake: 123 },
    commentsCount: 67,
    sharesCount: 78,
  },
  {
    id: 'clip-8',
    userId: 'user-15',
    description: 'Лучший момент турнира 🎮 ЭЙС!',
    thumbnailUrl: 'https://picsum.photos/seed/clip8/400/700',
    musicTrack: 'Epic Gaming Mix — Drop',
    reactions: { fire: 5600, laugh: 890, heart: 1200, hundred: 2300, handshake: 345 },
    commentsCount: 123,
    sharesCount: 89,
  },
];

// --------------------------------------------
// Chats (6+)
// --------------------------------------------
export interface Chat {
  id: string;
  type: 'private' | 'group' | 'channel';
  name: string;
  avatar: string;
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  members: string[];
}

export const chats: Chat[] = [
  {
    id: 'chat-1',
    type: 'private',
    name: 'Мария Иванова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария',
    lastMessage: 'Привет! Посмотри мой новый клип 😊',
    lastMessageTime: '2025-03-04T10:30:00Z',
    unreadCount: 2,
    members: ['user-1', 'user-2'],
  },
  {
    id: 'chat-2',
    type: 'group',
    name: 'Креативная команда',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Креатив',
    lastMessage: 'Встречаемся завтра в 15:00 для съёмки',
    lastMessageTime: '2025-03-04T09:45:00Z',
    unreadCount: 5,
    members: ['user-1', 'user-2', 'user-5', 'user-8', 'user-14'],
  },
  {
    id: 'chat-3',
    type: 'private',
    name: 'Дмитрий Козлов',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
    lastMessage: 'Залил новый код, глянь пушреквест',
    lastMessageTime: '2025-03-04T08:15:00Z',
    unreadCount: 1,
    members: ['user-1', 'user-3'],
  },
  {
    id: 'chat-4',
    type: 'channel',
    name: 'Точка Официальный',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Tochka',
    lastMessage: '🎉 Новая функция: Гео-Истории! Делитесь моментами на карте.',
    lastMessageTime: '2025-03-04T07:00:00Z',
    unreadCount: 0,
    members: ['user-1', 'user-2', 'user-3', 'user-4', 'user-5', 'user-6', 'user-7', 'user-8', 'user-9', 'user-10'],
  },
  {
    id: 'chat-5',
    type: 'group',
    name: 'Фотографы Москвы',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Фотомосква',
    lastMessage: 'Кто идёт на фотопрогулку в выходные?',
    lastMessageTime: '2025-03-03T22:30:00Z',
    unreadCount: 3,
    members: ['user-1', 'user-5', 'user-10', 'user-3'],
  },
  {
    id: 'chat-6',
    type: 'private',
    name: 'Елена Смирнова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена',
    lastMessage: 'Можешь дать интервью для моего подкаста? 🎙️',
    lastMessageTime: '2025-03-03T19:00:00Z',
    unreadCount: 0,
    members: ['user-1', 'user-4'],
  },
  {
    id: 'chat-7',
    type: 'group',
    name: 'Киберспорт Казань',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Киберспорт',
    lastMessage: 'GG! Отличная игра была сегодня 🎮',
    lastMessageTime: '2025-03-03T23:30:00Z',
    unreadCount: 12,
    members: ['user-15', 'user-3', 'user-11'],
  },
];

// --------------------------------------------
// Messages (per chat, 10+ messages each)
// --------------------------------------------
export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
  type: 'text' | 'image' | 'voice' | 'system' | 'video_message';
  videoMessageDuration?: number; // seconds, for video_message type
  isMirrored?: boolean; // front camera mirror effect
}

export const messages: Message[] = [
  // Chat 1 - Private with Мария
  { id: 'msg-1-1', chatId: 'chat-1', senderId: 'user-2', text: 'Привет, Алексей! 👋', timestamp: '2025-03-04T10:00:00Z', type: 'text' },
  { id: 'msg-1-2', chatId: 'chat-1', senderId: 'user-1', text: 'Привет, Маша! Как дела?', timestamp: '2025-03-04T10:02:00Z', type: 'text' },
  { id: 'msg-1-3', chatId: 'chat-1', senderId: 'user-2', text: 'Всё супер! Закончила новый клип', timestamp: '2025-03-04T10:05:00Z', type: 'text' },
  { id: 'msg-1-4', chatId: 'chat-1', senderId: 'user-2', text: 'https://picsum.photos/seed/clipmsg/600/400', timestamp: '2025-03-04T10:06:00Z', type: 'image' },
  { id: 'msg-1-5', chatId: 'chat-1', senderId: 'user-1', text: 'Ого, выглядит круто! 🎬', timestamp: '2025-03-04T10:10:00Z', type: 'text' },
  { id: 'msg-1-6', chatId: 'chat-1', senderId: 'user-2', text: 'Спасибо! Целый день снимали', timestamp: '2025-03-04T10:12:00Z', type: 'text' },
  { id: 'msg-1-7', chatId: 'chat-1', senderId: 'user-1', text: 'Где снимали?', timestamp: '2025-03-04T10:15:00Z', type: 'text' },
  { id: 'msg-1-8', chatId: 'chat-1', senderId: 'user-2', text: 'На Петроградке, в старых дворах', timestamp: '2025-03-04T10:18:00Z', type: 'text' },
  { id: 'msg-1-9', chatId: 'chat-1', senderId: 'user-2', text: '🎙️ Голосовое сообщение', timestamp: '2025-03-04T10:20:00Z', type: 'voice' },
  { id: 'msg-1-9b', chatId: 'chat-1', senderId: 'user-2', text: '🎬 Кружок', timestamp: '2025-03-04T10:22:00Z', type: 'video_message', videoMessageDuration: 15, isMirrored: true },
  { id: 'msg-1-10', chatId: 'chat-1', senderId: 'user-2', text: 'Привет! Посмотри мой новый клип 😊', timestamp: '2025-03-04T10:30:00Z', type: 'text' },
  { id: 'msg-1-11', chatId: 'chat-1', senderId: 'user-1', text: '🎬 Кружок', timestamp: '2025-03-04T10:35:00Z', type: 'video_message', videoMessageDuration: 8, isMirrored: true },

  // Chat 2 - Креативная команда
  { id: 'msg-2-1', chatId: 'chat-2', senderId: 'user-5', text: 'Народ, есть идея для совместного проекта!', timestamp: '2025-03-04T08:00:00Z', type: 'text' },
  { id: 'msg-2-2', chatId: 'chat-2', senderId: 'user-14', text: 'Рассказывай! 🎨', timestamp: '2025-03-04T08:05:00Z', type: 'text' },
  { id: 'msg-2-3', chatId: 'chat-2', senderId: 'user-5', text: 'Хочу сделать фоторепортаж с иллюстрациями от Дарьи', timestamp: '2025-03-04T08:10:00Z', type: 'text' },
  { id: 'msg-2-4', chatId: 'chat-2', senderId: 'user-8', text: 'А я могу написать саундтрек! 🎵', timestamp: '2025-03-04T08:15:00Z', type: 'text' },
  { id: 'msg-2-5', chatId: 'chat-2', senderId: 'user-2', text: 'Круто! Я сниму бекстейдж 🎬', timestamp: '2025-03-04T08:20:00Z', type: 'text' },
  { id: 'msg-2-6', chatId: 'chat-2', senderId: 'user-1', text: 'Я в деле! Когда начинаем?', timestamp: '2025-03-04T09:00:00Z', type: 'text' },
  { id: 'msg-2-7', chatId: 'chat-2', senderId: 'user-5', text: 'Давайте завтра встретимся и обсудим', timestamp: '2025-03-04T09:15:00Z', type: 'text' },
  { id: 'msg-2-8', chatId: 'chat-2', senderId: 'user-14', text: 'Мне подходит! Я свободна после 14:00', timestamp: '2025-03-04T09:20:00Z', type: 'text' },
  { id: 'msg-2-9', chatId: 'chat-2', senderId: 'user-2', text: 'Давайте в 15:00 в кафе на Невском?', timestamp: '2025-03-04T09:30:00Z', type: 'text' },
  { id: 'msg-2-10', chatId: 'chat-2', senderId: 'user-5', text: 'Встречаемся завтра в 15:00 для съёмки', timestamp: '2025-03-04T09:45:00Z', type: 'text' },
  { id: 'msg-2-11', chatId: 'chat-2', senderId: 'user-1', text: '🎉 Отлично, жду!', timestamp: '2025-03-04T09:50:00Z', type: 'text' },
  { id: 'msg-2-12', chatId: 'chat-2', senderId: 'user-5', text: '🎬 Кружок', timestamp: '2025-03-04T09:55:00Z', type: 'video_message', videoMessageDuration: 30 },

  // Chat 3 - Private with Дмитрий
  { id: 'msg-3-1', chatId: 'chat-3', senderId: 'user-3', text: 'Привет! Сделал рефакторинг модуля авторизации', timestamp: '2025-03-04T07:00:00Z', type: 'text' },
  { id: 'msg-3-2', chatId: 'chat-3', senderId: 'user-1', text: 'О, круто! Что изменилось?', timestamp: '2025-03-04T07:30:00Z', type: 'text' },
  { id: 'msg-3-3', chatId: 'chat-3', senderId: 'user-3', text: 'Перешёл на JWT refresh tokens, плюс добавил rate limiting', timestamp: '2025-03-04T07:35:00Z', type: 'text' },
  { id: 'msg-3-4', chatId: 'chat-3', senderId: 'user-1', text: 'Звучит солидно. Тесты написал?', timestamp: '2025-03-04T07:40:00Z', type: 'text' },
  { id: 'msg-3-5', chatId: 'chat-3', senderId: 'user-3', text: 'Конечно! 42 теста, все зелёные ✅', timestamp: '2025-03-04T07:45:00Z', type: 'text' },
  { id: 'msg-3-6', chatId: 'chat-3', senderId: 'user-1', text: 'Молодец! Создавай PR', timestamp: '2025-03-04T08:00:00Z', type: 'text' },
  { id: 'msg-3-7', chatId: 'chat-3', senderId: 'user-3', text: 'Уже создал, вот ссылка', timestamp: '2025-03-04T08:05:00Z', type: 'text' },
  { id: 'msg-3-8', chatId: 'chat-3', senderId: 'user-3', text: 'https://picsum.photos/seed/code/600/400', timestamp: '2025-03-04T08:10:00Z', type: 'image' },
  { id: 'msg-3-9', chatId: 'chat-3', senderId: 'user-1', text: 'Посмотрю сегодня вечером', timestamp: '2025-03-04T08:12:00Z', type: 'text' },
  { id: 'msg-3-10', chatId: 'chat-3', senderId: 'user-3', text: 'Залил новый код, глянь пушреквест', timestamp: '2025-03-04T08:15:00Z', type: 'text' },

  // Chat 4 - Точка Официальный (channel)
  { id: 'msg-4-1', chatId: 'chat-4', senderId: 'system', text: '📢 Добро пожаловать в официальный канал Точки!', timestamp: '2025-03-01T10:00:00Z', type: 'system' },
  { id: 'msg-4-2', chatId: 'chat-4', senderId: 'system', text: '🆕 Обновление 4.1: Добавлены Гео-Истории и маячки!', timestamp: '2025-03-02T09:00:00Z', type: 'system' },
  { id: 'msg-4-3', chatId: 'chat-4', senderId: 'system', text: '🎯 Новый челлендж: «Мой город в кадре». Участвуйте и получайте баллы Кодекса!', timestamp: '2025-03-03T08:00:00Z', type: 'system' },
  { id: 'msg-4-4', chatId: 'chat-4', senderId: 'system', text: '🎉 Новая функция: Гео-Истории! Делитесь моментами на карте.', timestamp: '2025-03-04T07:00:00Z', type: 'system' },

  // Chat 5 - Фотографы Москвы
  { id: 'msg-5-1', chatId: 'chat-5', senderId: 'user-5', text: 'Ребята, кто хочет на фотопрогулку?', timestamp: '2025-03-03T20:00:00Z', type: 'text' },
  { id: 'msg-5-2', chatId: 'chat-5', senderId: 'user-10', text: 'Я всегда за! 📸', timestamp: '2025-03-03T20:05:00Z', type: 'text' },
  { id: 'msg-5-3', chatId: 'chat-5', senderId: 'user-3', text: 'Куда планируете?', timestamp: '2025-03-03T20:10:00Z', type: 'text' },
  { id: 'msg-5-4', chatId: 'chat-5', senderId: 'user-5', text: 'Думаю, Замоскворечье — там потрясающие дворы', timestamp: '2025-03-03T20:15:00Z', type: 'text' },
  { id: 'msg-5-5', chatId: 'chat-5', senderId: 'user-10', text: 'Отличный выбор! Там ещё старые церкви красивые', timestamp: '2025-03-03T21:00:00Z', type: 'text' },
  { id: 'msg-5-6', chatId: 'chat-5', senderId: 'user-1', text: 'Я смогу присоединиться после обеда', timestamp: '2025-03-03T21:30:00Z', type: 'text' },
  { id: 'msg-5-7', chatId: 'chat-5', senderId: 'user-5', text: 'Давайте в 14:00 у метро Павелецкая', timestamp: '2025-03-03T22:00:00Z', type: 'text' },
  { id: 'msg-5-8', chatId: 'chat-5', senderId: 'user-3', text: ' ок, меня устраивает', timestamp: '2025-03-03T22:15:00Z', type: 'text' },
  { id: 'msg-5-9', chatId: 'chat-5', senderId: 'user-10', text: 'Беру плёночный Зенит! 🎞️', timestamp: '2025-03-03T22:20:00Z', type: 'text' },
  { id: 'msg-5-10', chatId: 'chat-5', senderId: 'user-5', text: 'Кто идёт на фотопрогулку в выходные?', timestamp: '2025-03-03T22:30:00Z', type: 'text' },
];

// --------------------------------------------
// Map Points (10+)
// --------------------------------------------
export interface MapPoint {
  id: string;
  type: 'geoStory' | 'beacon' | 'meetup' | 'task' | 'shop';
  lat: number;
  lng: number;
  title: string;
  description: string;
  userId?: string;
  active?: boolean;
}

export const mapPoints: MapPoint[] = [
  {
    id: 'map-1',
    type: 'geoStory',
    lat: 55.7539,
    lng: 37.6208,
    title: 'Закат на Красной площади',
    description: 'Невероятные цвета неба сегодня вечером',
    userId: 'user-1',
    active: true,
  },
  {
    id: 'map-2',
    type: 'beacon',
    lat: 55.7517,
    lng: 37.5925,
    title: 'Алексей на Арбате 📍',
    description: 'Фотосъёмка в центре Москвы',
    userId: 'user-1',
    active: true,
  },
  {
    id: 'map-3',
    type: 'meetup',
    lat: 55.7307,
    lng: 37.5930,
    title: 'Встреча фотографов',
    description: 'Фотопрогулка в Парке Горького, суббота 14:00',
    userId: 'user-5',
    active: true,
  },
  {
    id: 'map-4',
    type: 'task',
    lat: 55.8317,
    lng: 37.6324,
    title: 'Задание: Сфотографируй ВДНХ',
    description: 'Найди и сфотографируй самый красивый павильон. Награда: 50 баллов Кодекса',
    active: true,
  },
  {
    id: 'map-5',
    type: 'shop',
    lat: 55.7617,
    lng: 37.6182,
    title: 'Мерч Дарьи 🎨',
    description: 'Футболки, худи и принты с авторскими иллюстрациями на Кузнецком мосту',
    userId: 'user-14',
    active: true,
  },
  {
    id: 'map-6',
    type: 'geoStory',
    lat: 55.7480,
    lng: 37.6025,
    title: 'Стрит-арт на Винзаводе',
    description: 'Новая выставка уличного искусства',
    userId: 'user-5',
    active: true,
  },
  {
    id: 'map-7',
    type: 'beacon',
    lat: 55.7415,
    lng: 37.6156,
    title: 'Руслан стримит 🎮',
    description: 'Киберспортивный стрим из антикафе на Павелецкой',
    userId: 'user-15',
    active: true,
  },
  {
    id: 'map-8',
    type: 'meetup',
    lat: 55.7640,
    lng: 37.6350,
    title: 'Джем сессион 🎵',
    description: 'Открытая музыкальная сессия в баре на Чистых прудах',
    userId: 'user-8',
    active: true,
  },
  {
    id: 'map-9',
    type: 'task',
    lat: 55.7590,
    lng: 37.6330,
    title: 'Задание: Запиши звук города',
    description: 'Запиши 30 секунд уличных звуков у Лубянки. Награда: 30 баллов Кодекса',
    active: false,
  },
  {
    id: 'map-10',
    type: 'geoStory',
    lat: 55.7307,
    lng: 37.5930,
    title: 'Золотая осень в Парке Горького',
    description: 'Последние тёплые дни этой осенью',
    userId: 'user-10',
    active: true,
  },
  {
    id: 'map-11',
    type: 'beacon',
    lat: 55.7746,
    lng: 37.6000,
    title: 'Сергей тренируется 💪',
    description: 'Тренировка на воркаут-площадке на Тверской',
    userId: 'user-9',
    active: true,
  },
];

// --------------------------------------------
// Shop Products (8+)
// --------------------------------------------
export interface ShopProduct {
  id: string;
  title: string;
  description: string;
  price: number;
  pricePoints: number;
  seller: string;
  images: string[];
  category: string;
  rating: number;
  reviewsCount: number;
}

export const shopProducts: ShopProduct[] = [
  {
    id: 'product-1',
    title: 'Футболка «Точка» Limited Edition',
    description: 'Эксклюзивная футболка с логотипом Точки. 100% хлопок, принт не выцветает.',
    price: 2490,
    pricePoints: 500,
    seller: 'user-14',
    images: ['https://picsum.photos/seed/product1/400/400'],
    category: 'мерч',
    rating: 4.8,
    reviewsCount: 124,
  },
  {
    id: 'product-2',
    title: 'Худи «Кодекс Мастера»',
    description: 'Тёплое худи для создателей контента. Доступно в 5 цветах.',
    price: 4990,
    pricePoints: 1000,
    seller: 'user-14',
    images: ['https://picsum.photos/seed/product2/400/400'],
    category: 'мерч',
    rating: 4.9,
    reviewsCount: 89,
  },
  {
    id: 'product-3',
    title: 'Пресет-пак для Lightroom «Город»',
    description: '10 профессиональных пресетов для городской фотографии. Мгновенная доставка.',
    price: 990,
    pricePoints: 200,
    seller: 'user-5',
    images: ['https://picsum.photos/seed/product3/400/400'],
    category: 'цифровой',
    rating: 4.7,
    reviewsCount: 234,
  },
  {
    id: 'product-4',
    title: 'Акустический мини-альбом «Тишина»',
    description: '5 треков в формате FLAC и MP3. Акустическая музыка для спокойных вечеров.',
    price: 599,
    pricePoints: 150,
    seller: 'user-8',
    images: ['https://picsum.photos/seed/product4/400/400'],
    category: 'музыка',
    rating: 4.9,
    reviewsCount: 56,
  },
  {
    id: 'product-5',
    title: 'Шаблоны для Stories «Нeon»',
    description: '25 неоновых шаблонов для историй. Совместимы с Canva и Figma.',
    price: 790,
    pricePoints: 180,
    seller: 'user-2',
    images: ['https://picsum.photos/seed/product5/400/400'],
    category: 'цифровой',
    rating: 4.6,
    reviewsCount: 178,
  },
  {
    id: 'product-6',
    title: 'Кружка «Маячок активен» ☕',
    description: 'Керамическая кружка с термоиндикатором. При наливании горячей воды маячок загорается!',
    price: 1290,
    pricePoints: 300,
    seller: 'user-14',
    images: ['https://picsum.photos/seed/product6/400/400'],
    category: 'мерч',
    rating: 4.5,
    reviewsCount: 67,
  },
  {
    id: 'product-7',
    title: 'Курс «Монтаж за 7 дней»',
    description: 'Видеокурс по монтажу в DaVinci Resolve. 21 урок + домашние задания.',
    price: 3490,
    pricePoints: 700,
    seller: 'user-2',
    images: ['https://picsum.photos/seed/product7/400/400'],
    category: 'обучение',
    rating: 4.8,
    reviewsCount: 312,
  },
  {
    id: 'product-8',
    title: 'Стикерпак «Жизнь Точки» 🌟',
    description: '40 уникальных стикеров для Telegram и WhatsApp. Мгновенная доставка.',
    price: 299,
    pricePoints: 80,
    seller: 'user-14',
    images: ['https://picsum.photos/seed/product8/400/400'],
    category: 'цифровой',
    rating: 4.4,
    reviewsCount: 445,
  },
  {
    id: 'product-9',
    title: 'Постер «Карта Точки» 🗺️',
    description: 'А2 постер с иллюстрированной картой Москвы в стиле Точки. Печать на премиум-бумаге.',
    price: 1990,
    pricePoints: 400,
    seller: 'user-14',
    images: ['https://picsum.photos/seed/product9/400/400'],
    category: 'мерч',
    rating: 4.7,
    reviewsCount: 34,
  },
];

// --------------------------------------------
// Audio Tracks (6+)
// --------------------------------------------
export interface AudioTrack {
  id: string;
  title: string;
  author: string;
  coverUrl: string;
  duration: number; // seconds
  category: 'podcast' | 'story' | 'narrative';
}

export const audioTracks: AudioTrack[] = [
  {
    id: 'audio-1',
    title: 'Внутри себя: Выгорание',
    author: 'Елена Смирнова',
    coverUrl: 'https://picsum.photos/seed/audio1/300/300',
    duration: 2400,
    category: 'podcast',
  },
  {
    id: 'audio-2',
    title: 'Один день в Токио',
    author: 'Наталья Лебедева',
    coverUrl: 'https://picsum.photos/seed/audio2/300/300',
    duration: 480,
    category: 'story',
  },
  {
    id: 'audio-3',
    title: 'Как начать свой бизнес',
    author: 'Игорь Новиков',
    coverUrl: 'https://picsum.photos/seed/audio3/300/300',
    duration: 3600,
    category: 'podcast',
  },
  {
    id: 'audio-4',
    title: 'Тишина: Акустический сет',
    author: 'Ольга Попова',
    coverUrl: 'https://picsum.photos/seed/audio4/300/300',
    duration: 720,
    category: 'story',
  },
  {
    id: 'audio-5',
    title: 'Городские легенды Москвы',
    author: 'Артём Волков',
    coverUrl: 'https://picsum.photos/seed/audio5/300/300',
    duration: 1800,
    category: 'narrative',
  },
  {
    id: 'audio-6',
    title: 'Путь к Мастеру: История Кодекса',
    author: 'Виктория Федорова',
    coverUrl: 'https://picsum.photos/seed/audio6/300/300',
    duration: 1200,
    category: 'narrative',
  },
  {
    id: 'audio-7',
    title: 'Киберспорт: Из хобби в профессию',
    author: 'Руслан Гилязов',
    coverUrl: 'https://picsum.photos/seed/audio7/300/300',
    duration: 2700,
    category: 'podcast',
  },
];

// --------------------------------------------
// Notifications (10+)
// --------------------------------------------
export interface Notification {
  id: string;
  type: 'social' | 'system' | 'promo';
  icon: string;
  text: string;
  timestamp: string;
  read: boolean;
}

export const notifications: Notification[] = [
  {
    id: 'notif-1',
    type: 'social',
    icon: 'heart',
    text: 'Мария Иванова оценила ваш пост 🔥',
    timestamp: '2025-03-04T10:30:00Z',
    read: false,
  },
  {
    id: 'notif-2',
    type: 'social',
    icon: 'comment',
    text: 'Дмитрий Козлов прокомментировал ваш пост: «Отличное фото!»',
    timestamp: '2025-03-04T09:45:00Z',
    read: false,
  },
  {
    id: 'notif-3',
    type: 'social',
    icon: 'follow',
    text: 'Елена Смирнова подписалась на вас',
    timestamp: '2025-03-04T09:00:00Z',
    read: false,
  },
  {
    id: 'notif-4',
    type: 'system',
    icon: 'kodex',
    text: '🎉 Поздравляем! Вы достигли уровня «Мастер»! Получено 500 баллов Кодекса.',
    timestamp: '2025-03-04T08:00:00Z',
    read: false,
  },
  {
    id: 'notif-5',
    type: 'social',
    icon: 'duel',
    text: 'Кирилл Соколов вызвал вас на дуэль клипов!',
    timestamp: '2025-03-04T07:30:00Z',
    read: false,
  },
  {
    id: 'notif-6',
    type: 'system',
    icon: 'beacon',
    text: '📍 Рядом с вами активирован маячок Артёма Волкова',
    timestamp: '2025-03-04T07:00:00Z',
    read: true,
  },
  {
    id: 'notif-7',
    type: 'promo',
    icon: 'sale',
    text: '🛍️ Скидка 20% в магазине Дарьи Тарасовой! Только сегодня.',
    timestamp: '2025-03-04T06:00:00Z',
    read: true,
  },
  {
    id: 'notif-8',
    type: 'social',
    icon: 'share',
    text: 'Ваш клип поделились 15 раз! Отличная популярность 🚀',
    timestamp: '2025-03-03T22:00:00Z',
    read: true,
  },
  {
    id: 'notif-9',
    type: 'system',
    icon: 'update',
    text: '🔄 Обновление 4.1: Гео-Истории, маячки и новый дизайн магазина',
    timestamp: '2025-03-03T18:00:00Z',
    read: true,
  },
  {
    id: 'notif-10',
    type: 'social',
    icon: 'mention',
    text: 'Виктория Федорова упомянула вас в посте',
    timestamp: '2025-03-03T15:00:00Z',
    read: true,
  },
  {
    id: 'notif-11',
    type: 'promo',
    icon: 'challenge',
    text: '🎯 Новый челлендж: «Мой город в кадре»! Участвуйте и выигрывайте баллы Кодекса',
    timestamp: '2025-03-03T12:00:00Z',
    read: true,
  },
  {
    id: 'notif-12',
    type: 'social',
    icon: 'reaction',
    text: '23 человека оценили вашу гео-историю «Закат на Красной площади»',
    timestamp: '2025-03-03T10:00:00Z',
    read: true,
  },
];

// --------------------------------------------
// Vacancies (4+)
// --------------------------------------------
export interface Vacancy {
  id: string;
  title: string;
  company: string;
  salary: string;
  location: string;
  tags: string[];
}

export const vacancies: Vacancy[] = [
  {
    id: 'vac-1',
    title: 'Frontend-разработчик (React)',
    company: 'Точка Лабс',
    salary: '200 000 — 350 000 ₽',
    location: 'Москва / Удалённо',
    tags: ['React', 'TypeScript', 'Next.js'],
  },
  {
    id: 'vac-2',
    title: 'UI/UX Дизайнер',
    company: 'Точка Лабс',
    salary: '150 000 — 250 000 ₽',
    location: 'Санкт-Петербург / Удалённо',
    tags: ['Figma', 'Дизайн-системы', 'Мобильный дизайн'],
  },
  {
    id: 'vac-3',
    title: 'Модератор контента',
    company: 'Точка Лабс',
    salary: '80 000 — 120 000 ₽',
    location: 'Удалённо',
    tags: ['Модерация', 'Комьюнити', 'Аналитика'],
  },
  {
    id: 'vac-4',
    title: 'Backend-разработчик (Go)',
    company: 'Точка Лабс',
    salary: '250 000 — 400 000 ₽',
    location: 'Москва / Удалённо',
    tags: ['Go', 'PostgreSQL', 'Микросервисы'],
  },
  {
    id: 'vac-5',
    title: 'SMM-менеджер',
    company: 'Креативное агентство «Вектор»',
    salary: '90 000 — 150 000 ₽',
    location: 'Казань',
    tags: ['SMM', 'Контент-план', 'Аналитика'],
  },
];

// --------------------------------------------
// Helper: Get user by ID
// --------------------------------------------
export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id);
}

// --------------------------------------------
// Helper: Get messages by chat ID
// --------------------------------------------
export function getMessagesByChatId(chatId: string): Message[] {
  return messages.filter((m) => m.chatId === chatId);
}

// --------------------------------------------
// Helper: Get stories with user data
// --------------------------------------------
export interface StoryWithUser extends Story {
  user: User;
}

export function getStoriesWithUsers(): StoryWithUser[] {
  return stories
    .map((story) => {
      const user = getUserById(story.userId);
      if (!user) return null;
      return { ...story, user };
    })
    .filter((s): s is StoryWithUser => s !== null);
}

// --------------------------------------------
// Comments (15+ per post, with nested replies)
// --------------------------------------------
export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  timestamp: string;
  likesCount: number;
  replyToId: string | null; // null = top-level comment, string = reply to another comment
}

export const comments: Comment[] = [
  // Comments for post-1
  { id: 'comment-1', postId: 'post-1', userId: 'user-2', text: 'Обалденный вид! 😍 Москва сверху — это что-то невероятное', timestamp: '2025-03-04T09:15:00Z', likesCount: 12, replyToId: null },
  { id: 'comment-2', postId: 'post-1', userId: 'user-3', text: 'Где именно снимал? Хочу туда же!', timestamp: '2025-03-04T09:30:00Z', likesCount: 5, replyToId: null },
  { id: 'comment-3', postId: 'post-1', userId: 'user-1', text: 'С Москва-Сити, 56 этаж 🏙️ Рекомендую!', timestamp: '2025-03-04T09:45:00Z', likesCount: 8, replyToId: 'comment-2' },
  { id: 'comment-4', postId: 'post-1', userId: 'user-5', text: 'Круто! Я тоже фоткаю города, но у нас в Екб попроще виды 😅', timestamp: '2025-03-04T10:00:00Z', likesCount: 3, replyToId: null },
  { id: 'comment-5', postId: 'post-1', userId: 'user-4', text: 'Фотографии потрясающие! Подскажи, на что снимаешь?', timestamp: '2025-03-04T10:20:00Z', likesCount: 7, replyToId: null },
  { id: 'comment-6', postId: 'post-1', userId: 'user-1', text: 'Sony A7 IV, объектив 24-70 GM 👌', timestamp: '2025-03-04T10:35:00Z', likesCount: 4, replyToId: 'comment-5' },
  { id: 'comment-7', postId: 'post-1', userId: 'user-6', text: 'Так красиво! Я тоже хочу в Москву 😭', timestamp: '2025-03-04T11:00:00Z', likesCount: 2, replyToId: null },
  { id: 'comment-8', postId: 'post-1', userId: 'user-9', text: 'Утро + Москва + фото = идеально 💯', timestamp: '2025-03-04T11:30:00Z', likesCount: 6, replyToId: null },
  { id: 'comment-9', postId: 'post-1', userId: 'user-8', text: 'А.playlist есть для таких съёмок? В наушниках что слушал? 🎵', timestamp: '2025-03-04T12:00:00Z', likesCount: 1, replyToId: null },
  { id: 'comment-10', postId: 'post-1', userId: 'user-10', text: 'Была в 30 городах мира, но Москва утром — особенная 🌅', timestamp: '2025-03-04T12:30:00Z', likesCount: 9, replyToId: null },
  { id: 'comment-11', postId: 'post-1', userId: 'user-7', text: 'Отличный контент! Можно использовать для промо?', timestamp: '2025-03-04T13:00:00Z', likesCount: 0, replyToId: null },
  { id: 'comment-12', postId: 'post-1', userId: 'user-1', text: 'Конечно, пиши в личку договоримся 🤝', timestamp: '2025-03-04T13:15:00Z', likesCount: 2, replyToId: 'comment-11' },
  { id: 'comment-13', postId: 'post-1', userId: 'user-11', text: 'Лайк за Москва-Сити! Я тоже там был на выходных', timestamp: '2025-03-04T14:00:00Z', likesCount: 3, replyToId: null },
  { id: 'comment-14', postId: 'post-1', userId: 'user-12', text: 'Просто магия города ✨ Фотографы — настоящие художники', timestamp: '2025-03-04T14:30:00Z', likesCount: 5, replyToId: null },
  { id: 'comment-15', postId: 'post-1', userId: 'user-13', text: 'Каждый раз когда вижу такие фото — хочу переехать в Москву 😂', timestamp: '2025-03-04T15:00:00Z', likesCount: 11, replyToId: null },
  { id: 'comment-16', postId: 'post-1', userId: 'user-15', text: 'Подписался! Жду ещё таких кадров 🔥', timestamp: '2025-03-04T16:00:00Z', likesCount: 1, replyToId: null },

  // Comments for post-2
  { id: 'comment-17', postId: 'post-2', userId: 'user-1', text: 'Мария, как всегда на высоте! 🎬', timestamp: '2025-03-04T07:30:00Z', likesCount: 15, replyToId: null },
  { id: 'comment-18', postId: 'post-2', userId: 'user-4', text: 'Подписалась на канал, контент огонь!', timestamp: '2025-03-04T08:00:00Z', likesCount: 8, replyToId: null },
  { id: 'comment-19', postId: 'post-2', userId: 'user-2', text: 'Спасибо всем за поддержку! ❤️ Новое видео завтра!', timestamp: '2025-03-04T08:30:00Z', likesCount: 22, replyToId: 'comment-18' },
  { id: 'comment-20', postId: 'post-2', userId: 'user-6', text: 'Где можно посмотреть полный ролик?', timestamp: '2025-03-04T09:00:00Z', likesCount: 3, replyToId: null },
  { id: 'comment-21', postId: 'post-2', userId: 'user-2', text: 'Ссылка в профиле! 😊', timestamp: '2025-03-04T09:10:00Z', likesCount: 5, replyToId: 'comment-20' },
  { id: 'comment-22', postId: 'post-2', userId: 'user-9', text: 'Дизайн — это не просто красиво, это образ мышления 💡', timestamp: '2025-03-04T10:00:00Z', likesCount: 7, replyToId: null },
  { id: 'comment-23', postId: 'post-2', userId: 'user-14', text: 'Наконец-то качественный контент про дизайн на русском!', timestamp: '2025-03-04T11:00:00Z', likesCount: 10, replyToId: null },

  // Comments for post-3
  { id: 'comment-24', postId: 'post-3', userId: 'user-3', text: 'Только что вышел новый релиз Rust 2025! 🦀', timestamp: '2025-03-04T06:30:00Z', likesCount: 18, replyToId: null },
  { id: 'comment-25', postId: 'post-3', userId: 'user-1', text: 'А на Python когда перенесёшь? 😄', timestamp: '2025-03-04T07:00:00Z', likesCount: 6, replyToId: null },
  { id: 'comment-26', postId: 'post-3', userId: 'user-3', text: 'Никогда! Rust — любовь с первого компиляла 🦀❤️', timestamp: '2025-03-04T07:15:00Z', likesCount: 14, replyToId: 'comment-25' },
  { id: 'comment-27', postId: 'post-3', userId: 'user-7', text: 'Как начинающий предприниматель, хочу сказать — код это актив 💼', timestamp: '2025-03-04T08:00:00Z', likesCount: 2, replyToId: null },
  { id: 'comment-28', postId: 'post-3', userId: 'user-13', text: 'Кто хочет вместе пойти на митап в Казань?', timestamp: '2025-03-04T09:00:00Z', likesCount: 9, replyToId: null },

  // Comments for post-4
  { id: 'comment-29', postId: 'post-4', userId: 'user-2', text: 'Елена, ваш подкаст буквально изменил мою жизнь! 🙏', timestamp: '2025-03-04T05:30:00Z', likesCount: 25, replyToId: null },
  { id: 'comment-30', postId: 'post-4', userId: 'user-4', text: 'Это лучшее, что я слышала! Спасибо 💜', timestamp: '2025-03-04T06:00:00Z', likesCount: 18, replyToId: 'comment-29' },
  { id: 'comment-31', postId: 'post-4', userId: 'user-6', text: 'Какая книга про психологию посоветуете для начинающих?', timestamp: '2025-03-04T07:00:00Z', likesCount: 4, replyToId: null },
  { id: 'comment-32', postId: 'post-4', userId: 'user-4', text: '"Психология влияния" Чалдини — мастрид! 📚', timestamp: '2025-03-04T07:15:00Z', likesCount: 11, replyToId: 'comment-31' },

  // Generic comments for any post
  { id: 'comment-33', postId: 'post-5', userId: 'user-1', text: 'Екатеринбург в кадре — уже лайк! 🏙️', timestamp: '2025-03-04T10:00:00Z', likesCount: 7, replyToId: null },
  { id: 'comment-34', postId: 'post-5', userId: 'user-10', text: 'Уличная фотография — это целое искусство', timestamp: '2025-03-04T11:00:00Z', likesCount: 5, replyToId: null },
  { id: 'comment-35', postId: 'post-6', userId: 'user-8', text: 'Музыка спасает мир 🌍🎵', timestamp: '2025-03-04T12:00:00Z', likesCount: 9, replyToId: null },
  { id: 'comment-36', postId: 'post-7', userId: 'user-7', text: 'Магазин в Точке — лучшее решение для бизнеса!', timestamp: '2025-03-04T09:00:00Z', likesCount: 4, replyToId: null },
  { id: 'comment-37', postId: 'post-8', userId: 'user-9', text: 'Фитнес — это стиль жизни! 💪', timestamp: '2025-03-04T08:00:00Z', likesCount: 6, replyToId: null },
  { id: 'comment-38', postId: 'post-8', userId: 'user-1', text: 'Какой план тренировок посоветуешь для новичков?', timestamp: '2025-03-04T08:30:00Z', likesCount: 3, replyToId: null },
  { id: 'comment-39', postId: 'post-8', userId: 'user-9', text: 'Начни с 3 дней в неделю, базовые упражнения! 🏋️', timestamp: '2025-03-04T08:45:00Z', likesCount: 8, replyToId: 'comment-38' },
  { id: 'comment-40', postId: 'post-9', userId: 'user-10', text: '30 стран — это вдохновляет! 🌍✈️', timestamp: '2025-03-04T14:00:00Z', likesCount: 13, replyToId: null },
]

export interface CommentWithUser extends Comment {
  user: User;
}

export function getCommentsWithUsers(postId: string): CommentWithUser[] {
  return comments
    .filter((comment) => comment.postId === postId)
    .map((comment) => {
      const user = getUserById(comment.userId);
      if (!user) return null;
      return { ...comment, user };
    })
    .filter((c): c is CommentWithUser => c !== null);
}

// --------------------------------------------
// Helper: Get posts with user data
// --------------------------------------------
export interface PostWithUser extends Post {
  user: User;
}

export function getPostsWithUsers(): PostWithUser[] {
  return posts
    .map((post) => {
      const user = getUserById(post.userId);
      if (!user) return null;
      return { ...post, user };
    })
    .filter((p): p is PostWithUser => p !== null);
}

// --------------------------------------------
// Helper: Get clips with user data
// --------------------------------------------
export interface ClipWithUser extends Clip {
  user: User;
}

export function getClipsWithUsers(): ClipWithUser[] {
  return clips
    .map((clip) => {
      const user = getUserById(clip.userId);
      if (!user) return null;
      return { ...clip, user };
    })
    .filter((c): c is ClipWithUser => c !== null);
}

// --------------------------------------------
// Beacon Users (Маяк 2.0)
// --------------------------------------------
export interface BeaconUser {
  id: string;
  name: string;
  avatar: string;
  distance: number; // meters
  activityType: string;
  interests: string[];
  kodexLevel: number;
  isOnline: boolean;
  message: string;
}

export const beaconUsers: BeaconUser[] = [
  {
    id: 'beacon-1',
    name: 'Дарья Тарасова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья',
    distance: 150,
    activityType: 'Спорт',
    interests: ['йога', 'бег', 'пилатес'],
    kodexLevel: 4,
    isOnline: true,
    message: 'Йога в парке через 30 мин! 🧘‍♀️',
  },
  {
    id: 'beacon-2',
    name: 'Игорь Новиков',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
    distance: 350,
    activityType: 'Настолки',
    interests: ['шахматы', 'настолки', 'DnD'],
    kodexLevel: 4,
    isOnline: true,
    message: 'Ищу компанию для Catan вечером 🎲',
  },
  {
    id: 'beacon-3',
    name: 'Елена Смирнова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена',
    distance: 500,
    activityType: 'Кофе',
    interests: ['кофе', 'литература', 'подкасты'],
    kodexLevel: 5,
    isOnline: true,
    message: 'Кофе и разговоры о книгах ☕📚',
  },
  {
    id: 'beacon-4',
    name: 'Артём Волков',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём',
    distance: 620,
    activityType: 'Прогулки',
    interests: ['фото', 'прогулки', 'архитектура'],
    kodexLevel: 3,
    isOnline: true,
    message: 'Фотопрогулка по переулкам 📸',
  },
  {
    id: 'beacon-5',
    name: 'Ольга Попова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга',
    distance: 780,
    activityType: 'Культура',
    interests: ['музыка', 'театр', 'выставки'],
    kodexLevel: 3,
    isOnline: true,
    message: 'Иду на выставку, кто со мной? 🎨',
  },
  {
    id: 'beacon-6',
    name: 'Руслан Гилязов',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Руслан',
    distance: 900,
    activityType: 'Технологии',
    interests: ['программирование', 'AI', 'стартапы'],
    kodexLevel: 3,
    isOnline: false,
    message: 'Хакатон в коворкинге на выходных 💻',
  },
  {
    id: 'beacon-7',
    name: 'Виктория Федорова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория',
    distance: 1100,
    activityType: 'Спорт',
    interests: ['танцы', 'фитнес', 'велосипед'],
    kodexLevel: 5,
    isOnline: true,
    message: 'Велопрогулка по набережной 🚴‍♀️',
  },
  {
    id: 'beacon-8',
    name: 'Кирилл Соколов',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Кирилл',
    distance: 1400,
    activityType: 'Настолки',
    interests: ['покер', 'мафия', 'настолки'],
    kodexLevel: 3,
    isOnline: true,
    message: 'Мафия на 10 человек, не хватает 3 🃏',
  },
  {
    id: 'beacon-9',
    name: 'Наталья Лебедева',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Наталья',
    distance: 1800,
    activityType: 'Прогулки',
    interests: ['путешествия', 'парки', 'природа'],
    kodexLevel: 3,
    isOnline: false,
    message: 'Прогулка по Парку Горького 🌳',
  },
  {
    id: 'beacon-10',
    name: 'Мария Иванова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария',
    distance: 2100,
    activityType: 'Культура',
    interests: ['кино', 'дизайн', 'искусство'],
    kodexLevel: 4,
    isOnline: true,
    message: 'Кинофестиваль в Доме кино 🎬',
  },
];

// --------------------------------------------
// Communities (Точки притяжения)
// --------------------------------------------
export interface Community {
  id: string;
  name: string;
  icon: string;
  description: string;
  membersCount: number;
  rulesCount: number;
  category: string;
  isFeatured: boolean;
  isJoined: boolean;
  isOpen: boolean;
  coverGradient: string;
}

export const communities: Community[] = [
  {
    id: 'comm-1',
    name: 'ФотоМосква',
    icon: '📷',
    description: 'Сообщество фотографов Москвы. Делимся кадрами, организуем фотопрогулки и выставки.',
    membersCount: 15400,
    rulesCount: 8,
    category: 'Искусство',
    isFeatured: true,
    isJoined: true,
    isOpen: true,
    coverGradient: 'from-rose-500 to-orange-400',
  },
  {
    id: 'comm-2',
    name: 'ТехноГик',
    icon: '💻',
    description: 'Технологии, стартапы, программирование. Обсуждаем тренды и помогаем друг другу.',
    membersCount: 23200,
    rulesCount: 12,
    category: 'Технологии',
    isFeatured: true,
    isJoined: true,
    isOpen: true,
    coverGradient: 'from-violet-500 to-purple-600',
  },
  {
    id: 'comm-3',
    name: 'Беговой клуб',
    icon: '🏃',
    description: 'Совместные пробежки, марафоны и тренировки. Все уровни подготовки!',
    membersCount: 8700,
    rulesCount: 6,
    category: 'Спорт',
    isFeatured: true,
    isJoined: false,
    isOpen: true,
    coverGradient: 'from-green-500 to-emerald-600',
  },
  {
    id: 'comm-4',
    name: 'Книжный червь',
    icon: '📚',
    description: 'Читаем, обсуждаем, рекомендуем. Книжный клуб каждую неделю.',
    membersCount: 6300,
    rulesCount: 5,
    category: 'Образование',
    isFeatured: false,
    isJoined: true,
    isOpen: true,
    coverGradient: 'from-amber-500 to-yellow-600',
  },
  {
    id: 'comm-5',
    name: 'DIY Мастера',
    icon: '🔧',
    description: 'Своими руками: от мебели до электроники. Делимся схемами и идеями.',
    membersCount: 4200,
    rulesCount: 7,
    category: 'Технологии',
    isFeatured: false,
    isJoined: false,
    isOpen: true,
    coverGradient: 'from-slate-500 to-zinc-600',
  },
  {
    id: 'comm-6',
    name: 'ВегаМосква',
    icon: '🌱',
    description: 'Веганская и вегетарианская еда в Москве. Рестораны, рецепты, доставки.',
    membersCount: 3100,
    rulesCount: 4,
    category: 'Еда',
    isFeatured: false,
    isJoined: false,
    isOpen: true,
    coverGradient: 'from-lime-500 to-green-600',
  },
  {
    id: 'comm-7',
    name: 'Клуб путешественников',
    icon: '✈️',
    description: 'Путешествия по России и миру. Советы, маршруты, попутчики.',
    membersCount: 12800,
    rulesCount: 9,
    category: 'Путешествия',
    isFeatured: true,
    isJoined: true,
    isOpen: true,
    coverGradient: 'from-sky-500 to-cyan-600',
  },
  {
    id: 'comm-8',
    name: 'Музыкальная гостиная',
    icon: '🎵',
    description: 'Живая музыка, джем-сейшны, открытые микрофоны. Играем вместе!',
    membersCount: 5600,
    rulesCount: 6,
    category: 'Музыка',
    isFeatured: false,
    isJoined: false,
    isOpen: true,
    coverGradient: 'from-fuchsia-500 to-pink-600',
  },
  {
    id: 'comm-9',
    name: 'Закрытый клуб инвесторов',
    icon: '💰',
    description: 'Инвестиции, фондовый рынок, крипта. Обсуждаем стратегии и делимся опытом.',
    membersCount: 2800,
    rulesCount: 15,
    category: 'Образование',
    isFeatured: false,
    isJoined: false,
    isOpen: false,
    coverGradient: 'from-emerald-500 to-teal-600',
  },
];

// --------------------------------------------
// Mentors (Наставничество)
// --------------------------------------------
export interface Mentor {
  id: string;
  name: string;
  avatar: string;
  kodexLevel: number;
  kodexPoints: number;
  skills: string[];
  rating: number;
  reviewCount: number;
  menteeCount: number;
  isVerified: boolean;
  bio: string;
  available: boolean;
  schedule: string;
}

export const mentors: Mentor[] = [
  {
    id: 'mentor-1',
    name: 'Виктория Федорова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Виктория',
    kodexLevel: 5,
    kodexPoints: 15000,
    skills: ['UX/UI дизайн', 'Figma', 'Брендинг'],
    rating: 4.9,
    reviewCount: 47,
    menteeCount: 12,
    isVerified: true,
    bio: 'Дизайн-лид с 8-летним опытом. Помогу построить портфолио и найти работу.',
    available: true,
    schedule: 'Будни, вечер',
  },
  {
    id: 'mentor-2',
    name: 'Игорь Новиков',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
    kodexLevel: 4,
    kodexPoints: 9800,
    skills: ['Rust', 'Go', 'Системный дизайн'],
    rating: 4.8,
    reviewCount: 32,
    menteeCount: 8,
    isVerified: true,
    bio: 'Backend-разработчик в большом техе. Научу писать чистый код.',
    available: true,
    schedule: 'Выходные',
  },
  {
    id: 'mentor-3',
    name: 'Елена Смирнова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Елена',
    kodexLevel: 5,
    kodexPoints: 12500,
    skills: ['Подкастинг', 'Сценарии', 'Озвучка'],
    rating: 5.0,
    reviewCount: 28,
    menteeCount: 6,
    isVerified: true,
    bio: 'Автор топ-подкаста. Помогу запустить свой подкаст с нуля.',
    available: false,
    schedule: 'Будни, утро',
  },
  {
    id: 'mentor-4',
    name: 'Артём Волков',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Артём',
    kodexLevel: 3,
    kodexPoints: 5100,
    skills: ['Фотография', 'Lightroom', 'Street photo'],
    rating: 4.7,
    reviewCount: 19,
    menteeCount: 4,
    isVerified: true,
    bio: 'Уличный фотограф. Покажу, как видеть кадры в обычном городе.',
    available: true,
    schedule: 'Выходные',
  },
  {
    id: 'mentor-5',
    name: 'Мария Иванова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария',
    kodexLevel: 4,
    kodexPoints: 8200,
    skills: ['Видеомонтаж', 'DaVinci Resolve', 'YouTube'],
    rating: 4.9,
    reviewCount: 41,
    menteeCount: 10,
    isVerified: true,
    bio: 'YouTube-блогер с 500K подписчиков. Помогу с контент-стратегией.',
    available: true,
    schedule: 'Будни, вечер',
  },
  {
    id: 'mentor-6',
    name: 'Дарья Тарасова',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья',
    kodexLevel: 4,
    kodexPoints: 7200,
    skills: ['SMM', 'Контент-план', 'Аналитика'],
    rating: 4.6,
    reviewCount: 15,
    menteeCount: 5,
    isVerified: true,
    bio: 'SMM-директор агентства. Научу продвигать без бюджета.',
    available: true,
    schedule: 'Будни, день',
  },
];

// --------------------------------------------
// Subscription Tiers (Подписки)
// --------------------------------------------
export interface SubscriptionTier {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  gradient: string;
  icon: string;
  popular?: boolean;
}

export const subscriptionTiers: SubscriptionTier[] = [
  {
    id: 'sub-profi',
    name: 'Профи',
    price: 299,
    period: 'мес',
    description: 'Расширенные возможности для активных пользователей',
    features: [
      'Видео до 2 часов',
      'Хранилище 500 ГБ',
      'Создание серверов без Кодекса',
      'Аналитика профиля',
      'Приоритет в поиске',
    ],
    gradient: 'from-violet-500 to-purple-600',
    icon: '⭐',
  },
  {
    id: 'sub-business',
    name: 'Бизнес',
    price: 999,
    period: 'мес',
    description: 'Полный набор инструментов для бизнеса и брендов',
    features: [
      'Всё из Профи',
      'Витрина товаров и услуг',
      'Геореклама',
      'Безлимитные Задания',
      'API-доступ',
      'Брендированные страницы',
    ],
    gradient: 'from-amber-500 to-orange-600',
    icon: '💼',
    popular: true,
  },
  {
    id: 'sub-messenger',
    name: 'Мессенджер+',
    price: 199,
    period: 'мес',
    description: 'Расширенный мессенджер для общения без ограничений',
    features: [
      'Группы до 5000 человек',
      'Облачное хранилище файлов',
      'Исчезающие сообщения',
      'HD-звонки до 50 человек',
      'Реакции на сообщения',
    ],
    gradient: 'from-sky-500 to-cyan-600',
    icon: '💬',
  },
  {
    id: 'sub-creator',
    name: 'Креатор',
    price: 599,
    period: 'мес',
    description: 'Инструменты для авторов контента и стримеров',
    features: [
      'Расширенный монтаж видео',
      'Библиотека музыки',
      'Партнёрская программа (доля от рекламы)',
      'Платные подписки на канал (80% автору)',
      'Приоритетная поддержка',
    ],
    gradient: 'from-rose-500 to-pink-600',
    icon: '🎬',
  },
];

// --------------------------------------------
// District Feed (Районная лента)
// --------------------------------------------
export interface DistrictPost {
  id: string;
  author: string;
  authorAvatar: string;
  type: 'news' | 'event' | 'discussion' | 'recommendation';
  title: string;
  text: string;
  image?: string;
  timestamp: Date;
  likes: number;
  comments: number;
  geoTag: string;
  isPinned: boolean;
  isOfficial: boolean;
}

export interface DistrictEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  attendees: number;
  maxAttendees: number;
  category: string;
  categoryIcon: string;
  isFree: boolean;
  price?: number;
}

export const districtPosts: DistrictPost[] = [
  {
    id: 'dp-1',
    author: 'Администрация района',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Администрация',
    type: 'news',
    title: 'Ремонт дороги на ул. Ленина завершён',
    text: 'Дорожные работы на участке между ул. Пушкина и пр. Мира завершены на две недели раньше срока. Движение открыто в обоих направлениях. Спасибо за терпение!',
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    likes: 89,
    comments: 23,
    geoTag: 'ул. Ленина, 45',
    isPinned: true,
    isOfficial: true,
  },
  {
    id: 'dp-2',
    author: 'Анна Кузнецова',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна',
    type: 'discussion',
    title: 'Кто-нибудь знает хороший ветеринар в районе?',
    text: 'Срочно нужен ветеринар для кота, предпочтительно рядом с метро. Буду благодарна за рекомендации!',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    likes: 15,
    comments: 31,
    geoTag: 'Рядом с м. Сокольники',
    isPinned: false,
    isOfficial: false,
  },
  {
    id: 'dp-3',
    author: 'Кофейня «Зерно»',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Кофейня',
    type: 'recommendation',
    title: '🎉 Новая сезонная карта напитков!',
    text: 'Попробуйте наш весенний раф с лавандой и сиропом из одуванчиков. Первые 50 гостей — скидка 30%!',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
    likes: 67,
    comments: 12,
    geoTag: 'ул. Чехова, 12',
    isPinned: false,
    isOfficial: false,
  },
  {
    id: 'dp-4',
    author: 'Дмитрий Волков',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
    type: 'news',
    title: 'В парке установили новые качели',
    text: 'Наконец-то! В Центральном парке установили новую детскую площадку с качелями-гнёздами. Дети в восторге! 🎉',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    likes: 124,
    comments: 18,
    geoTag: 'Центральный парк',
    isPinned: false,
    isOfficial: false,
  },
  {
    id: 'dp-5',
    author: 'Управа района',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Управа',
    type: 'news',
    title: 'Отключение горячей воды 15-20 марта',
    text: 'В связи с плановыми работами, горячая вода будет отключена в домах с 15 по 20 марта по адресу: ул. Гагарина, д. 1-25. Подробности на сайте управы.',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    likes: 34,
    comments: 56,
    geoTag: 'ул. Гагарина',
    isPinned: true,
    isOfficial: true,
  },
  {
    id: 'dp-6',
    author: 'Марина Соколова',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Марина',
    type: 'recommendation',
    title: 'Лучший хлеб в районе 🥖',
    text: 'Пекарня на углу Садовой и Пушкина — невероятный хлеб на закваске! Круассаны просто 🔥 Приходите до 10 утра, разбирают моментально.',
    timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000),
    likes: 203,
    comments: 45,
    geoTag: 'ул. Садовая, 8',
    isPinned: false,
    isOfficial: false,
  },
  {
    id: 'dp-7',
    author: 'Фитнес-клуб «Энергия»',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Фитнес',
    type: 'event',
    title: 'Бесплатная йога в парке в субботу',
    text: 'Приглашаем на бесплатную утреннюю йогу в Центральном парке! Суббота, 10:00. Берите коврики и хорошее настроение 🧘‍♀️',
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
    likes: 156,
    comments: 28,
    geoTag: 'Центральный парк, главная аллея',
    isPinned: false,
    isOfficial: false,
  },
  {
    id: 'dp-8',
    author: 'Игорь Петров',
    authorAvatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
    type: 'discussion',
    title: 'Предложение: велосипедная дорожка по набережной',
    text: 'Ребята, кто за то, чтобы попросить управу проложить велодорожку по набережной? Весной хочется кататься безопасно. Ставьте 🔥 если поддерживаете!',
    timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000),
    likes: 312,
    comments: 89,
    geoTag: 'Набережная реки',
    isPinned: false,
    isOfficial: false,
  },
];

// --------------------------------------------
// Video Channels (5+)
// --------------------------------------------
export interface VideoChannel {
  id: string;
  name: string;
  avatar: string;
  subscribers: number;
  verified: boolean;
  description: string;
}

export const videoChannels: VideoChannel[] = [
  {
    id: 'vch-1',
    name: 'ТехноМир',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=technomir',
    subscribers: 2450000,
    verified: true,
    description: 'Обзоры гаджетов, технологий и всего самого интересного из мира IT',
  },
  {
    id: 'vch-2',
    name: 'МашаВлог',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=МашаВлог',
    subscribers: 890000,
    verified: true,
    description: 'Лайфстайл, дизайн и жизнь в Петербурге 🌉',
  },
  {
    id: 'vch-3',
    name: 'ГеймерПро',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=gamerpro',
    subscribers: 1560000,
    verified: true,
    description: 'Стримы, обзоры игр и киберспорт 🎮',
  },
  {
    id: 'vch-4',
    name: 'НаукаПросто',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=nauka',
    subscribers: 670000,
    verified: true,
    description: 'Наука простым языком для всех 🧪',
  },
  {
    id: 'vch-5',
    name: 'Путешествуй!',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=travel',
    subscribers: 430000,
    verified: false,
    description: 'Бюджетные путешествия, лайфхаки и маршруты ✈️',
  },
  {
    id: 'vch-6',
    name: 'МузыкаLive',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=musicalive',
    subscribers: 1120000,
    verified: true,
    description: 'Живые выступления, каверы и музыкальные обзоры 🎵',
  },
  {
    id: 'vch-7',
    name: 'СпортМотивация',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=sport',
    subscribers: 780000,
    verified: false,
    description: 'Фитнес, тренировки и мотивация на каждый день 💪',
  },
];

// --------------------------------------------
// Video Items (20+)
// --------------------------------------------
export interface VideoComment {
  id: string;
  userId: string;
  text: string;
  likes: number;
  time: string;
  replies?: VideoComment[];
}

export interface VideoItem {
  id: string;
  channelId: string;
  title: string;
  thumbnail: string;
  views: number;
  duration: number; // seconds
  uploadedAt: string;
  category: string;
  likes: number;
  dislikes: number;
  description: string;
  comments: VideoComment[];
  isShort?: boolean;
}

export const videoItems: VideoItem[] = [
  {
    id: 'vid-1',
    channelId: 'vch-1',
    title: 'iPhone 17 Pro — полный обзор и сравнение с конкурентами',
    thumbnail: 'https://picsum.photos/seed/vid1/640/360',
    views: 1245000,
    duration: 1842,
    uploadedAt: '2025-03-03T14:00:00Z',
    category: 'Технологии',
    likes: 45000,
    dislikes: 1200,
    description: 'Полный обзор нового iPhone 17 Pro. Камера, производительность, батарея — всё, что нужно знать перед покупкой. Сравниваем с Samsung Galaxy S25 и Pixel 9 Pro.',
    comments: [
      { id: 'vc-1', userId: 'user-3', text: 'Отличный обзор! Жду сравнение с Pixel', likes: 234, time: '2 часа назад', replies: [{ id: 'vc-1-r1', userId: 'user-2', text: 'Да, Pixel сейчас топ!', likes: 12, time: '1 час назад' }] },
      { id: 'vc-2', userId: 'user-5', text: 'Камера впечатляет 📸', likes: 89, time: '3 часа назад' },
      { id: 'vc-3', userId: 'user-9', text: 'Ценник кусается конечно...', likes: 456, time: '5 часов назад' },
    ],
  },
  {
    id: 'vid-2',
    channelId: 'vch-2',
    title: 'День из жизни дизайнера в СПб | Влог',
    thumbnail: 'https://picsum.photos/seed/vid2/640/360',
    views: 567000,
    duration: 924,
    uploadedAt: '2025-03-04T08:30:00Z',
    category: 'Лайфстайл',
    likes: 23000,
    dislikes: 340,
    description: 'Как проходит мой день как дизайнера в Санкт-Петербурге. Утренняя рутина, работа в офисе, прогулки по городу.',
    comments: [
      { id: 'vc-4', userId: 'user-4', text: 'Обожаю такие влоги! ❤️', likes: 78, time: '1 час назад' },
      { id: 'vc-5', userId: 'user-6', text: 'СПб лучший город!', likes: 145, time: '2 часа назад' },
    ],
  },
  {
    id: 'vid-3',
    channelId: 'vch-3',
    title: 'GTA 6 — первый геймплей! Всё что известно',
    thumbnail: 'https://picsum.photos/seed/vid3/640/360',
    views: 3450000,
    duration: 2400,
    uploadedAt: '2025-03-02T18:00:00Z',
    category: 'Игры',
    likes: 156000,
    dislikes: 5600,
    description: 'Разбираем первый геймплей GTA 6. Графика, механики, карта и все детали, которые удалось заметить в первом трейлере.',
    comments: [
      { id: 'vc-6', userId: 'user-15', text: 'Жду не могу дождаться! 🔥', likes: 2345, time: '1 день назад' },
      { id: 'vc-7', userId: 'user-3', text: 'Графика нереальная', likes: 890, time: '1 день назад', replies: [{ id: 'vc-7-r1', userId: 'user-11', text: 'Это точно!', likes: 23, time: '20 часов назад' }] },
    ],
  },
  {
    id: 'vid-4',
    channelId: 'vch-4',
    title: 'Квантовые компьютеры: как они работают и зачем нужны?',
    thumbnail: 'https://picsum.photos/seed/vid4/640/360',
    views: 890000,
    duration: 1320,
    uploadedAt: '2025-03-03T10:00:00Z',
    category: 'Наука',
    likes: 56000,
    dislikes: 780,
    description: 'Простое объяснение квантовых вычислений. Что такое кубит, суперпозиция и запутанность. И почему квантовые компьютеры — будущее.',
    comments: [
      { id: 'vc-8', userId: 'user-3', text: 'Наконец-то понял! Спасибо 🧠', likes: 567, time: '4 часа назад' },
      { id: 'vc-9', userId: 'user-7', text: 'Было бы круто про квантовую криптографию', likes: 89, time: '6 часов назад' },
    ],
  },
  {
    id: 'vid-5',
    channelId: 'vch-5',
    title: 'Топ-10 мест в Грузии, которые стоит посетить',
    thumbnail: 'https://picsum.photos/seed/vid5/640/360',
    views: 432000,
    duration: 1080,
    uploadedAt: '2025-03-01T12:00:00Z',
    category: 'Путешествия',
    likes: 21000,
    dislikes: 230,
    description: 'Мой топ-10 мест в Грузии. От Тбилиси до горных деревень Сванетии. Бюджет, маршруты и лайфхаки для путешественников.',
    comments: [
      { id: 'vc-10', userId: 'user-10', text: 'Сванетия — это космос! 🏔️', likes: 234, time: '2 дня назад' },
    ],
  },
  {
    id: 'vid-6',
    channelId: 'vch-6',
    title: 'Лучшие каверы 2025 | Подборка',
    thumbnail: 'https://picsum.photos/seed/vid6/640/360',
    views: 780000,
    duration: 720,
    uploadedAt: '2025-03-04T16:00:00Z',
    category: 'Музыка',
    likes: 34000,
    dislikes: 450,
    description: 'Подборка лучших каверов за начало 2025 года. От рока до поп-музыки.',
    comments: [
      { id: 'vc-11', userId: 'user-8', text: 'Кавер на №3 — просто шедевр 🎵', likes: 123, time: '30 мин назад' },
    ],
  },
  {
    id: 'vid-7',
    channelId: 'vch-7',
    title: 'Программа тренировок для начинающих | 30 дней',
    thumbnail: 'https://picsum.photos/seed/vid7/640/360',
    views: 567000,
    duration: 1560,
    uploadedAt: '2025-03-02T07:00:00Z',
    category: 'Спорт',
    likes: 28000,
    dislikes: 340,
    description: 'Полная программа тренировок на 30 дней для начинающих. Без инвентаря, дома. Начни менять тело уже сегодня!',
    comments: [
      { id: 'vc-12', userId: 'user-9', text: 'День 15 — уже вижу результат! 💪', likes: 678, time: '1 день назад' },
      { id: 'vc-13', userId: 'user-6', text: 'А можно беременным?', likes: 45, time: '2 дня назад' },
    ],
  },
  {
    id: 'vid-8',
    channelId: 'vch-1',
    title: 'Лучшие ноутбуки 2025 | Рейтинг от бюджетных до премиум',
    thumbnail: 'https://picsum.photos/seed/vid8/640/360',
    views: 890000,
    duration: 1920,
    uploadedAt: '2025-03-04T11:00:00Z',
    category: 'Технологии',
    likes: 38000,
    dislikes: 980,
    description: 'Полный рейтинг ноутбуков 2025 года. От бюджетных вариантов за 40К до премиальных моделей. Тесты производительности, автономности и экранов.',
    comments: [
      { id: 'vc-14', userId: 'user-3', text: 'MacBook Air M4 — лучший выбор', likes: 345, time: '3 часа назад' },
    ],
  },
  {
    id: 'vid-9',
    channelId: 'vch-3',
    title: 'Cyberpunk 2077 Phantom Liberty — стоит ли играть в 2025?',
    thumbnail: 'https://picsum.photos/seed/vid9/640/360',
    views: 1230000,
    duration: 1680,
    uploadedAt: '2025-03-03T20:00:00Z',
    category: 'Игры',
    likes: 67000,
    dislikes: 2100,
    description: 'Cyberpunk 2077 после всех патчей и дополнения Phantom Liberty. Стоит ли возвращаться в Найт-Сити?',
    comments: [
      { id: 'vc-15', userId: 'user-15', text: 'После патчей — совсем другая игра!', likes: 567, time: '5 часов назад', replies: [{ id: 'vc-15-r1', userId: 'user-11', text: 'Согласен, дополнение топ', likes: 34, time: '4 часа назад' }] },
    ],
  },
  {
    id: 'vid-10',
    channelId: 'vch-4',
    title: 'Чёрные дыры: что будет, если туда упасть?',
    thumbnail: 'https://picsum.photos/seed/vid10/640/360',
    views: 2100000,
    duration: 1140,
    uploadedAt: '2025-02-28T15:00:00Z',
    category: 'Наука',
    likes: 89000,
    dislikes: 1200,
    description: 'Что произойдёт, если человек попадёт в чёрную дыру? Спагеттификация, замедление времени и парадоксы.',
    comments: [
      { id: 'vc-16', userId: 'user-3', text: 'Научпоп на высоте! 🌌', likes: 1234, time: '3 дня назад' },
      { id: 'vc-17', userId: 'user-1', text: 'А если квантовая запутанность...', likes: 89, time: '2 дня назад' },
    ],
  },
  {
    id: 'vid-11',
    channelId: 'vch-2',
    title: 'Как я оформила квартиру в скандинавском стиле',
    thumbnail: 'https://picsum.photos/seed/vid11/640/360',
    views: 345000,
    duration: 840,
    uploadedAt: '2025-03-04T09:00:00Z',
    category: 'Лайфстайл',
    likes: 18000,
    dislikes: 210,
    description: 'Тур по моей квартире. Скандинавский минимализм, IKEA хаки и бюджетные решения для интерьера.',
    comments: [
      { id: 'vc-18', userId: 'user-4', text: 'Очень уютно! 🏠', likes: 56, time: '2 часа назад' },
    ],
  },
  {
    id: 'vid-12',
    channelId: 'vch-5',
    title: 'Бюджетное путешествие в Стамбул | 30 000₽ на 5 дней',
    thumbnail: 'https://picsum.photos/seed/vid12/640/360',
    views: 567000,
    duration: 1260,
    uploadedAt: '2025-03-03T12:00:00Z',
    category: 'Путешествия',
    likes: 25000,
    dislikes: 380,
    description: 'Как провести 5 дней в Стамбуле на 30 000 рублей. Жильё, еда, транспорт и достопримечательности.',
    comments: [
      { id: 'vc-19', userId: 'user-10', text: 'Стамбул — любовь! 🇹🇷', likes: 234, time: '6 часов назад' },
      { id: 'vc-20', userId: 'user-16', text: 'Рецепты восточной кухни тоже нужны!', likes: 67, time: '4 часа назад' },
    ],
  },
  {
    id: 'vid-13',
    channelId: 'vch-6',
    title: 'Как написать песню | Полный гайд для начинающих',
    thumbnail: 'https://picsum.photos/seed/vid13/640/360',
    views: 234000,
    duration: 2160,
    uploadedAt: '2025-03-02T14:00:00Z',
    category: 'Музыка',
    likes: 12000,
    dislikes: 156,
    description: 'Пошаговый гайд по написанию песни. От идеи до готового трека. Аккорды, текст, аранжировка.',
    comments: [
      { id: 'vc-21', userId: 'user-8', text: 'Наконец нормальный гайд! 🎸', likes: 89, time: '1 день назад' },
    ],
  },
  {
    id: 'vid-14',
    channelId: 'vch-7',
    title: 'Йога для начинающих | 20 минут в день',
    thumbnail: 'https://picsum.photos/seed/vid14/640/360',
    views: 456000,
    duration: 1200,
    uploadedAt: '2025-03-04T06:00:00Z',
    category: 'Спорт',
    likes: 22000,
    dislikes: 180,
    description: 'Простая йога-практика для начинающих. 20 минут в день для здоровья и гибкости.',
    comments: [
      { id: 'vc-22', userId: 'user-4', text: 'Каждое утро с этим видео 🧘‍♀️', likes: 345, time: '3 часа назад' },
    ],
  },
  {
    id: 'vid-15',
    channelId: 'vch-1',
    title: 'Умный дом 2025 — полный гайд по автоматизации',
    thumbnail: 'https://picsum.photos/seed/vid15/640/360',
    views: 678000,
    duration: 2580,
    uploadedAt: '2025-03-01T16:00:00Z',
    category: 'Технологии',
    likes: 31000,
    dislikes: 560,
    description: 'Всё об умном доме в 2025 году. AliExpress устройства, Home Assistant, автоматизация и сценарии.',
    comments: [
      { id: 'vc-23', userId: 'user-7', text: 'Home Assistant — это сила!', likes: 234, time: '2 дня назад' },
      { id: 'vc-24', userId: 'user-3', text: 'Сделал по вашему гайду, всё работает', likes: 56, time: '1 день назад' },
    ],
  },
  {
    id: 'vid-16',
    channelId: 'vch-3',
    title: 'Топ-20 инди-игр 2025 которые вы пропустили',
    thumbnail: 'https://picsum.photos/seed/vid16/640/360',
    views: 890000,
    duration: 1800,
    uploadedAt: '2025-03-04T13:00:00Z',
    category: 'Игры',
    likes: 42000,
    dislikes: 890,
    description: 'Двадцать невероятных инди-игр, которые вы могли пропустить. От платформеров до нарративных приключений.',
    comments: [
      { id: 'vc-25', userId: 'user-15', text: 'Hollow Knight Silksong на первом месте! 🎮', likes: 890, time: '1 час назад' },
    ],
  },
  {
    id: 'vid-17',
    channelId: 'vch-4',
    title: 'Искусственный интеллект в 2025: что нас ждёт?',
    thumbnail: 'https://picsum.photos/seed/vid17/640/360',
    views: 1560000,
    duration: 1500,
    uploadedAt: '2025-03-04T10:00:00Z',
    category: 'Наука',
    likes: 71000,
    dislikes: 2300,
    description: 'Развитие ИИ в 2025 году. AGI, мультимодальные модели, роботы и этические вопросы.',
    comments: [
      { id: 'vc-26', userId: 'user-3', text: 'AGI ближе чем мы думаем 🤖', likes: 678, time: '45 мин назад', replies: [{ id: 'vc-26-r1', userId: 'user-7', text: 'Согласен, прогресс сумасшедший', likes: 45, time: '30 мин назад' }] },
      { id: 'vc-27', userId: 'user-1', text: 'Интересно про этику ИИ', likes: 234, time: '2 часа назад' },
    ],
  },
  {
    id: 'vid-18',
    channelId: 'vch-5',
    title: 'Камчатка — край вулканов и медведей | Документалка',
    thumbnail: 'https://picsum.photos/seed/vid18/640/360',
    views: 345000,
    duration: 2640,
    uploadedAt: '2025-02-27T12:00:00Z',
    category: 'Путешествия',
    likes: 19000,
    dislikes: 120,
    description: 'Документальный фильм о путешествии на Камчатку. Вулканы, гейзеры, медведи и горячие источники.',
    comments: [
      { id: 'vc-28', userId: 'user-10', text: 'Камчатка — мечта! 🌋', likes: 345, time: '4 дня назад' },
    ],
  },
  {
    id: 'vid-19',
    channelId: 'vch-2',
    title: 'Макияж за 5 минут | Быстрый утренний routine',
    thumbnail: 'https://picsum.photos/seed/vid19/640/360',
    views: 432000,
    duration: 540,
    uploadedAt: '2025-03-04T07:00:00Z',
    category: 'Лайфстайл',
    likes: 21000,
    dislikes: 190,
    description: 'Быстрый утренний макияж за 5 минут. Минимум продуктов, максимум эффекта.',
    comments: [
      { id: 'vc-29', userId: 'user-14', text: 'Сохранила себе! 💄', likes: 67, time: '1 час назад' },
    ],
    isShort: false,
  },
  {
    id: 'vid-20',
    channelId: 'vch-6',
    title: 'Фортепиано для начинающих | Урок 1',
    thumbnail: 'https://picsum.photos/seed/vid20/640/360',
    views: 189000,
    duration: 3000,
    uploadedAt: '2025-03-03T17:00:00Z',
    category: 'Музыка',
    likes: 9800,
    dislikes: 89,
    description: 'Первый урок из серии «Фортепиано для начинающих». Ноты, ритм, первые мелодии.',
    comments: [
      { id: 'vc-30', userId: 'user-8', text: 'Наконец-то нормальные уроки! 🎹', likes: 45, time: '8 часов назад' },
    ],
  },
  {
    id: 'vid-21',
    channelId: 'vch-7',
    title: 'CrossFit vs Бодибилдинг | Что выбрать?',
    thumbnail: 'https://picsum.photos/seed/vid21/640/360',
    views: 234000,
    duration: 960,
    uploadedAt: '2025-03-04T15:00:00Z',
    category: 'Спорт',
    likes: 11000,
    dislikes: 890,
    description: 'Сравнение CrossFit и бодибилдинга. Плюсы и минусы каждого направления. Как выбрать своё?',
    comments: [
      { id: 'vc-31', userId: 'user-9', text: 'CrossFit — это жизнь!', likes: 78, time: '2 часа назад' },
      { id: 'vc-32', userId: 'user-5', text: 'А можно совмещать?', likes: 34, time: '1 час назад', replies: [{ id: 'vc-32-r1', userId: 'user-9', text: 'Можно, но осторожно', likes: 12, time: '45 мин назад' }] },
    ],
  },
  {
    id: 'vid-22',
    channelId: 'vch-1',
    title: 'Сборка ПК за 100К в 2025 | Топовая конфигурация',
    thumbnail: 'https://picsum.photos/seed/vid22/640/360',
    views: 1560000,
    duration: 2100,
    uploadedAt: '2025-03-02T11:00:00Z',
    category: 'Технологии',
    likes: 67000,
    dislikes: 1800,
    description: 'Собираем мощный ПК за 100 000₽ в 2025 году. RTX 5070, Ryzen 7 9800X3D и всё необходимое для 4K гейминга.',
    comments: [
      { id: 'vc-33', userId: 'user-3', text: 'RTX 5070 — огонь! 🔥', likes: 567, time: '1 день назад' },
    ],
  },
  {
    id: 'vid-23',
    channelId: 'vch-3',
    title: 'Стримим Elden Ring DLC | Первый проход',
    thumbnail: 'https://picsum.photos/seed/vid23/640/360',
    views: 678000,
    duration: 5400,
    uploadedAt: '2025-03-04T19:00:00Z',
    category: 'Игры',
    likes: 34000,
    dislikes: 560,
    description: 'Первый проход нового DLC для Elden Ring. Стрим полное прохождение!',
    comments: [
      { id: 'vc-34', userId: 'user-15', text: 'Elden Ring FOREVER! ⚔️', likes: 345, time: '30 мин назад' },
    ],
  },
  {
    id: 'vid-24',
    channelId: 'vch-4',
    title: 'Почему небо голубое? | Наука для детей и взрослых',
    thumbnail: 'https://picsum.photos/seed/vid24/640/360',
    views: 456000,
    duration: 480,
    uploadedAt: '2025-03-04T08:00:00Z',
    category: 'Наука',
    likes: 24000,
    dislikes: 120,
    description: 'Простое объяснение, почему небо голубое. Рэлеевское рассеяние для начинающих.',
    comments: [
      { id: 'vc-35', userId: 'user-6', text: 'Наконец поняла! 😄', likes: 89, time: '4 часа назад' },
    ],
  },
  {
    id: 'vid-25',
    channelId: 'vch-6',
    title: 'Топ-5 гитаристов всех времён',
    thumbnail: 'https://picsum.photos/seed/vid25/640/360',
    views: 345000,
    duration: 900,
    uploadedAt: '2025-03-03T22:00:00Z',
    category: 'Музыка',
    likes: 16000,
    dislikes: 340,
    description: 'Мой топ-5 гитаристов всех времён. От Хендрикса до современных виртуозов.',
    comments: [
      { id: 'vc-36', userId: 'user-8', text: 'Где Van Halen?! 🎸', likes: 78, time: '12 часов назад' },
    ],
  },
];

// --------------------------------------------
// Video Playlists (3+)
// --------------------------------------------
export interface VideoPlaylist {
  id: string;
  title: string;
  description: string;
  videoIds: string[];
  thumbnail: string;
}

export const videoPlaylists: VideoPlaylist[] = [
  {
    id: 'pl-1',
    title: 'Лучшие обзоры технологий 2025',
    description: 'Подборка лучших обзоров гаджетов и технологий за 2025 год',
    videoIds: ['vid-1', 'vid-8', 'vid-15', 'vid-22'],
    thumbnail: 'https://picsum.photos/seed/pl1/640/360',
  },
  {
    id: 'pl-2',
    title: 'Геймерский марафон',
    description: 'Лучшие игровые видео для марафонского просмотра',
    videoIds: ['vid-3', 'vid-9', 'vid-16', 'vid-23'],
    thumbnail: 'https://picsum.photos/seed/pl2/640/360',
  },
  {
    id: 'pl-3',
    title: 'Наука и познание',
    description: 'Увлекательные видео о науке и технологиях будущего',
    videoIds: ['vid-4', 'vid-10', 'vid-17', 'vid-24'],
    thumbnail: 'https://picsum.photos/seed/pl3/640/360',
  },
];

export const districtEvents: DistrictEvent[] = [
  {
    id: 'de-1',
    title: 'Субботник в парке',
    date: '15 марта',
    time: '10:00',
    location: 'Центральный парк',
    description: 'Приглашаем всех на субботник! Инвентарь выдадут на месте.',
    attendees: 42,
    maxAttendees: 100,
    category: 'Экология',
    categoryIcon: '🌿',
    isFree: true,
  },
  {
    id: 'de-2',
    title: 'Концерт во дворе',
    date: '16 марта',
    time: '18:00',
    location: 'Двор дома 15 по ул. Чехова',
    description: 'Местные музыканты выступят с акустическим концертом.',
    attendees: 28,
    maxAttendees: 60,
    category: 'Музыка',
    categoryIcon: '🎵',
    isFree: true,
  },
  {
    id: 'de-3',
    title: 'Мастер-класс по лепке',
    date: '17 марта',
    time: '14:00',
    location: 'КДЦ «Вдохновение»',
    description: 'Мастер-класс по глиняной лепке для всей семьи.',
    attendees: 15,
    maxAttendees: 20,
    category: 'Творчество',
    categoryIcon: '🎨',
    isFree: false,
    price: 500,
  },
  {
    id: 'de-4',
    title: 'Квиз-найт в баре',
    date: '18 марта',
    time: '20:00',
    location: 'Бар «На углу»',
    description: 'Интеллектуальная игра в командах. Приз — счёт за ужин!',
    attendees: 36,
    maxAttendees: 48,
    category: 'Развлечения',
    categoryIcon: '🧠',
    isFree: false,
    price: 300,
  },
  {
    id: 'de-5',
    title: 'Йога в парке',
    date: '19 марта',
    time: '10:00',
    location: 'Центральный парк',
    description: 'Бесплатная утренняя йога на свежем воздухе.',
    attendees: 22,
    maxAttendees: 40,
    category: 'Спорт',
    categoryIcon: '🧘',
    isFree: true,
  },
];

// --------------------------------------------
// Subscription Plans (Task 6)
// --------------------------------------------
export interface SubscriptionPlan {
  id: string;
  name: string;
  identifier: string;
  price: number;
  period: 'month' | 'year';
  type: 'user' | 'business' | 'creator';
  status: 'active' | 'archived';
  features: string[];
  limits: string[];
  trialDays: number;
  requirePaymentData: boolean;
  activeSubscribers: number;
  trialToPaidConversion: number;
  monthlyRevenue: number;
}

export const subscriptionPlans: SubscriptionPlan[] = [
  {
    id: 'plan-basic',
    name: 'Базовый',
    identifier: 'basic',
    price: 0,
    period: 'month',
    type: 'user',
    status: 'active',
    features: ['Лента и клипы', 'Мессенджер (базовый)', 'Карта', 'Гео-сторис'],
    limits: ['Видео до 30 сек', 'Группы до 50 чел', 'Хранилище 1 ГБ'],
    trialDays: 0,
    requirePaymentData: false,
    activeSubscribers: 89300,
    trialToPaidConversion: 0,
    monthlyRevenue: 0,
  },
  {
    id: 'plan-plus',
    name: 'Плюс',
    identifier: 'plus',
    price: 149,
    period: 'month',
    type: 'user',
    status: 'active',
    features: ['Всё из Базового', 'HD-звонки', 'Облачное хранилище', 'Стикерпаки', 'Реакции на сообщения', 'Исчезающие сообщения'],
    limits: ['Видео до 2 мин', 'Группы до 500 чел', 'Хранилище 50 ГБ'],
    trialDays: 7,
    requirePaymentData: false,
    activeSubscribers: 12400,
    trialToPaidConversion: 68,
    monthlyRevenue: 1847600,
  },
  {
    id: 'plan-pro',
    name: 'Про',
    identifier: 'pro',
    price: 299,
    period: 'month',
    type: 'user',
    status: 'active',
    features: ['Всё из Плюс', 'Расширенная аналитика', 'Приоритет в поиске', 'Ранний доступ к функциям', 'Креативная студия'],
    limits: ['Видео до 15 мин', 'Группы до 5000 чел', 'Хранилище 500 ГБ'],
    trialDays: 14,
    requirePaymentData: true,
    activeSubscribers: 5800,
    trialToPaidConversion: 72,
    monthlyRevenue: 1734200,
  },
  {
    id: 'plan-business',
    name: 'Бизнес',
    identifier: 'business',
    price: 999,
    period: 'month',
    type: 'business',
    status: 'active',
    features: ['Всё из Про', 'Витрина товаров', 'Геореклама', 'API-доступ', 'Брендированные страницы', 'Безлимитные задания', 'Партнёрская программа'],
    limits: ['Видео до 2 часов', 'Безлимит групп', 'Хранилище 5 ТБ'],
    trialDays: 30,
    requirePaymentData: true,
    activeSubscribers: 1200,
    trialToPaidConversion: 55,
    monthlyRevenue: 1198800,
  },
];

// --------------------------------------------
// Promo Codes (Task 6)
// --------------------------------------------
export interface PromoCode {
  id: string;
  code: string;
  discountType: 'percent' | 'free_months';
  discountValue: number;
  validFrom: string;
  validTo: string;
  usageCount: number;
  maxUsage: number;
  status: 'active' | 'expired' | 'disabled';
  applicablePlanId: string | null;
}

export const promoCodes: PromoCode[] = [
  {
    id: 'promo-1',
    code: 'TOCHKA2024',
    discountType: 'percent',
    discountValue: 20,
    validFrom: '2024-01-01',
    validTo: '2025-12-31',
    usageCount: 3450,
    maxUsage: 10000,
    status: 'active',
    applicablePlanId: null,
  },
  {
    id: 'promo-2',
    code: 'WELCOME',
    discountType: 'free_months',
    discountValue: 1,
    validFrom: '2024-06-01',
    validTo: '2025-06-30',
    usageCount: 8900,
    maxUsage: 50000,
    status: 'active',
    applicablePlanId: 'plan-plus',
  },
  {
    id: 'promo-3',
    code: 'BUSINESS50',
    discountType: 'percent',
    discountValue: 50,
    validFrom: '2024-03-01',
    validTo: '2024-09-30',
    usageCount: 500,
    maxUsage: 500,
    status: 'expired',
    applicablePlanId: 'plan-business',
  },
];

// --------------------------------------------
// User Subscription State (Task 6)
// --------------------------------------------
export interface UserSubscription {
  plan: string;
  planId: string;
  status: 'active' | 'trial' | 'cancelled';
  trialEndsAt: string | null;
  nextBilling: string | null;
  startedAt: string;
}

export const currentUserSubscription: UserSubscription = {
  plan: 'Плюс',
  planId: 'plan-plus',
  status: 'trial',
  trialEndsAt: '2025-03-15',
  nextBilling: '2025-03-15',
  startedAt: '2025-03-08',
};

// --------------------------------------------
// Billing History (Task 6)
// --------------------------------------------
export interface BillingRecord {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: 'paid' | 'pending' | 'refunded';
  planId: string;
}

export const billingHistory: BillingRecord[] = [
  { id: 'bill-1', date: '2025-03-08', description: 'Подписка Плюс — Пробный период', amount: 0, status: 'paid', planId: 'plan-plus' },
  { id: 'bill-2', date: '2025-02-01', description: 'Подписка Плюс — Месяц', amount: 149, status: 'paid', planId: 'plan-plus' },
  { id: 'bill-3', date: '2025-01-01', description: 'Подписка Плюс — Месяц', amount: 149, status: 'paid', planId: 'plan-plus' },
  { id: 'bill-4', date: '2024-12-15', description: 'Подписка Плюс — Промо WELCOME', amount: 0, status: 'paid', planId: 'plan-plus' },
];
