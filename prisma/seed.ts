import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Начинаем заполнение базы данных...')

  // Clean up existing data
  await prisma.like.deleteMany()
  await prisma.comment.deleteMany()
  await prisma.message.deleteMany()
  await prisma.chatMember.deleteMany()
  await prisma.chat.deleteMany()
  await prisma.notification.deleteMany()
  await prisma.follow.deleteMany()
  await prisma.story.deleteMany()
  await prisma.product.deleteMany()
  await prisma.clip.deleteMany()
  await prisma.post.deleteMany()
  await prisma.user.deleteMany()

  console.log('🗑️ Очищены старые данные')

  // ==================== USERS ====================
  const users = await Promise.all([
    prisma.user.create({
      data: {
        phone: '+79001234567',
        username: 'alexey_p',
        name: 'Алексей Петров',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Алексей',
        bio: 'Создатель контента 🎥 Фотограф | Москва',
        dateOfBirth: '2000-03-15',
        isMinor: false,
        kodexLevel: 5,
        kodexPoints: 12450,
        badges: 'early_adopter,content_creator,beacon_pioneer',
        followers: 1234,
        following: 567,
        isCreator: true,
        isBeaconActive: true,
        mood: '🎯 В потоке',
        subscriptionPlan: 'plus',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79002345678',
        username: 'maria_s',
        name: 'Мария Сидорова',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Мария',
        bio: 'Художница 🎨 Иллюстратор | Санкт-Петербург',
        dateOfBirth: '1998-07-22',
        isMinor: false,
        kodexLevel: 4,
        kodexPoints: 8900,
        badges: 'early_adopter,artist',
        followers: 892,
        following: 345,
        isCreator: true,
        isBeaconActive: false,
        mood: '✨ Творю',
        subscriptionPlan: 'basic',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79003456789',
        username: 'dima_k',
        name: 'Дмитрий Козлов',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дмитрий',
        bio: 'Геймер 🎮 Стример | Казань',
        dateOfBirth: '2003-11-08',
        isMinor: false,
        kodexLevel: 3,
        kodexPoints: 5600,
        badges: 'gamer,streamer',
        followers: 567,
        following: 234,
        isCreator: true,
        isBeaconActive: true,
        mood: '🎮 В игре',
        subscriptionPlan: 'basic',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79004567890',
        username: 'anna_v',
        name: 'Анна Волкова',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Анна',
        bio: 'Музыкант 🎵 Певица | Екатеринбург',
        dateOfBirth: '1999-05-30',
        isMinor: false,
        kodexLevel: 4,
        kodexPoints: 7800,
        badges: 'musician,content_creator',
        followers: 2100,
        following: 189,
        isCreator: true,
        isBeaconActive: false,
        mood: '🎵 На вайбе',
        subscriptionPlan: 'plus',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79005678901',
        username: 'sasha_n',
        name: 'Александр Новиков',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Александр',
        bio: 'Разработчик 💻 Python | Новосибирск',
        dateOfBirth: '1995-01-12',
        isMinor: false,
        kodexLevel: 2,
        kodexPoints: 3200,
        badges: 'developer',
        followers: 345,
        following: 456,
        isCreator: false,
        isBeaconActive: false,
        mood: '',
        subscriptionPlan: 'basic',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79006789012',
        username: 'kate_m',
        name: 'Екатерина Морозова',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Екатерина',
        bio: 'Путешественница ✈️ Блогер | Краснодар',
        dateOfBirth: '2001-09-18',
        isMinor: false,
        kodexLevel: 3,
        kodexPoints: 4800,
        badges: 'traveler,blogger',
        followers: 1567,
        following: 278,
        isCreator: true,
        isBeaconActive: true,
        mood: '✈️ В пути',
        subscriptionPlan: 'plus',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79007890123',
        username: 'igor_l',
        name: 'Игорь Лебедев',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Игорь',
        bio: 'Спортсмен ⚽ Футбол | Ростов-на-Дону',
        dateOfBirth: '2002-04-05',
        isMinor: false,
        kodexLevel: 2,
        kodexPoints: 2100,
        badges: 'sportsman',
        followers: 456,
        following: 123,
        isCreator: false,
        isBeaconActive: true,
        mood: '⚽ Играю',
        subscriptionPlan: 'basic',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79008901234',
        username: 'olya_t',
        name: 'Ольга Тихонова',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ольга',
        bio: 'Кулинар 🍳 Фуд-блогер | Воронеж',
        dateOfBirth: '1997-12-25',
        isMinor: false,
        kodexLevel: 3,
        kodexPoints: 5100,
        badges: 'foodie,blogger',
        followers: 890,
        following: 234,
        isCreator: true,
        isBeaconActive: false,
        mood: '🍳 Готовлю',
        subscriptionPlan: 'basic',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79009012345',
        username: 'vanya_s',
        name: 'Иван Соколов',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Иван',
        bio: 'Студент 📚 Физтех | Москва',
        dateOfBirth: '2005-08-14',
        isMinor: false,
        kodexLevel: 1,
        kodexPoints: 800,
        badges: 'student',
        followers: 89,
        following: 156,
        isCreator: false,
        isBeaconActive: false,
        mood: '📚 Учусь',
        subscriptionPlan: 'basic',
      },
    }),
    prisma.user.create({
      data: {
        phone: '+79000123456',
        username: 'dasha_k',
        name: 'Дарья Кузнецова',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Дарья',
        bio: 'Танцовщица 💃 Хореограф | Нижний Новгород',
        dateOfBirth: '2004-06-03',
        isMinor: false,
        kodexLevel: 3,
        kodexPoints: 4300,
        badges: 'dancer,creator',
        followers: 678,
        following: 345,
        isCreator: true,
        isBeaconActive: true,
        mood: '💃 Танцую',
        subscriptionPlan: 'plus',
      },
    }),
  ])

  console.log(`✅ Создано ${users.length} пользователей`)

  // ==================== POSTS ====================
  const posts = await Promise.all([
    prisma.post.create({
      data: {
        text: 'Сегодня потрясающий закат в Москве! 🌅 Кто ещё наслаждается этим видом?',
        images: '[]',
        reactions: '{"fire":5,"heart":3}',
        commentsCount: 2,
        sharesCount: 1,
        geoTag: 'Москва, Россия',
        tags: 'закат,москва,фото',
        authorId: users[0].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Новая иллюстрация готова! 💙 Три дня работы, но результат того стоит. Что думаете?',
        images: '[]',
        reactions: '{"fire":12,"heart":8,"laugh":1}',
        commentsCount: 5,
        sharesCount: 3,
        tags: 'арт,иллюстрация,творчество',
        authorId: users[1].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Стрим сегодня в 20:00! Будем проходить новую игру 🎮 Залетайте!',
        images: '[]',
        reactions: '{"fire":7,"hundred":3}',
        commentsCount: 8,
        sharesCount: 2,
        tags: 'стрим,игры,трансляция',
        authorId: users[2].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Новая песня уже в работе 🎵 Скоро поделюсь превью! Кто ждёт?',
        images: '[]',
        reactions: '{"heart":15,"fire":10}',
        commentsCount: 12,
        sharesCount: 5,
        tags: 'музыка,новинка,превью',
        authorId: users[3].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Написал новый скрипт для автоматизации. Экономит 2 часа в день! 💻 Кто хочет — пишите в личку',
        images: '[]',
        reactions: '{"handshake":4,"hundred":2}',
        commentsCount: 3,
        sharesCount: 1,
        tags: 'код,автоматизация,python',
        authorId: users[4].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Вернулась из Грузии! 🇬🇪 Какие люди, какая еда... Обязательно расскажу всё в блоге!',
        images: '[]',
        reactions: '{"fire":9,"heart":6}',
        commentsCount: 7,
        sharesCount: 4,
        geoTag: 'Тбилиси, Грузия',
        tags: 'путешествие,грузия,блог',
        authorId: users[5].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Тренировка на максимум! 💪 100 отжиманий и 5 км пробежки. Кто со мной завтра?',
        images: '[]',
        reactions: '{"fire":6,"hundred":3}',
        commentsCount: 4,
        sharesCount: 1,
        tags: 'спорт,тренировка,фитнес',
        authorId: users[6].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Рецепт дня: борщ по рецепту бабушки 🍲 Секрет в зажарке! Способ в комментариях 👇',
        images: '[]',
        reactions: '{"heart":11,"fire":4}',
        commentsCount: 9,
        sharesCount: 6,
        tags: 'еда,рецепт,борщ,кулинария',
        authorId: users[7].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Сдал экзамен по квантовой физике! 🎉 95/100, я в шоке сам 😅',
        images: '[]',
        reactions: '{"hundred":8,"handshake":5}',
        commentsCount: 6,
        sharesCount: 2,
        tags: 'учёба,экзамен,физика',
        authorId: users[8].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Новый танец для TikTok! 💃 Кто хочет повторить — туториал завтра!',
        images: '[]',
        reactions: '{"fire":14,"heart":7}',
        commentsCount: 10,
        sharesCount: 8,
        tags: 'танец,туториал,тренд',
        authorId: users[9].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Майские в парке Горького — лучшее время года! 🌸 Кто ещё гуляет?',
        images: '[]',
        reactions: '{"heart":5,"fire":2}',
        commentsCount: 3,
        sharesCount: 1,
        geoTag: 'Парк Горького, Москва',
        tags: 'москва,парк,весна',
        authorId: users[0].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Подборка лучших книг для программистов 📚 Сохраняйте!',
        images: '[]',
        reactions: '{"hundred":6,"handshake":3}',
        commentsCount: 4,
        sharesCount: 7,
        tags: 'книги,программирование,подборка',
        authorId: users[4].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Обзор нового айфона 📱 Стоит ли обновляться? Мой вердикт: ДА!',
        images: '[]',
        reactions: '{"fire":8,"laugh":3}',
        commentsCount: 15,
        sharesCount: 9,
        tags: 'обзор,техника,айфон',
        authorId: users[0].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Акварель — это терапия 🎨 Каждый штрих успокаивает. Рекомендую попробовать!',
        images: '[]',
        reactions: '{"heart":9,"fire":4}',
        commentsCount: 3,
        sharesCount: 2,
        tags: 'акварель,арт,терапия',
        authorId: users[1].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Кибертурнир через неделю! 🏆 Готовим команду. Нужен снайпер — кто в деле?',
        images: '[]',
        reactions: '{"fire":11,"hundred":5}',
        commentsCount: 18,
        sharesCount: 3,
        tags: 'киберспорт,турнир,команда',
        authorId: users[2].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Кавер на новую песню Billy Eilish 🎤 Записала за 2 часа. Как вам?',
        images: '[]',
        reactions: '{"heart":20,"fire":8}',
        commentsCount: 14,
        sharesCount: 6,
        tags: 'музыка,кавер,пение',
        authorId: users[3].id,
      },
    }),
    prisma.post.create({
      data: {
        text: '5 мест в Бали, о которых не знают туристы 🌴 Подробности в блоге!',
        images: '[]',
        reactions: '{"fire":13,"heart":7}',
        commentsCount: 11,
        sharesCount: 10,
        geoTag: 'Бали, Индонезия',
        tags: 'путешествие,бали,секреты',
        authorId: users[5].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Гол! ⚽ Победили 3:1! Лучшая игра сезона!',
        images: '[]',
        reactions: '{"fire":15,"hundred":6}',
        commentsCount: 8,
        sharesCount: 4,
        tags: 'футбол,победа,гол',
        authorId: users[6].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Домашняя паста карбонара за 30 минут 🍝 Проще, чем кажется!',
        images: '[]',
        reactions: '{"heart":8,"fire":5}',
        commentsCount: 6,
        sharesCount: 5,
        tags: 'рецепт,паста,готовка',
        authorId: users[7].id,
      },
    }),
    prisma.post.create({
      data: {
        text: 'Летняя школа в МФТИ — лучший опыт этого лета! 🔬 Столько новых знакомств и знаний',
        images: '[]',
        reactions: '{"handshake":4,"hundred":3}',
        commentsCount: 5,
        sharesCount: 2,
        tags: 'наука,мфти,летняяшкола',
        authorId: users[8].id,
      },
    }),
  ])

  console.log(`✅ Создано ${posts.length} постов`)

  // ==================== CLIPS ====================
  const clips = await Promise.all([
    prisma.clip.create({
      data: {
        description: 'Закат на Воробьёвых горах 🌅 #москва #закат',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Вечерний блюз',
        musicArtist: 'DJ Moscow',
        reactions: '{"fire":25,"heart":12}',
        commentsCount: 5,
        sharesCount: 8,
        authorId: users[0].id,
      },
    }),
    prisma.clip.create({
      data: {
        description: 'Скоростной рисунок за 60 секунд 🎨 #арт #таймлапс',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Creative Flow',
        musicArtist: 'ArtBeats',
        reactions: '{"fire":18,"heart":15}',
        commentsCount: 7,
        sharesCount: 4,
        authorId: users[1].id,
      },
    }),
    prisma.clip.create({
      data: {
        description: 'Эпичный момент из стрима! 🎮 #гейминг #момент',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Epic Win',
        musicArtist: 'GameOST',
        reactions: '{"fire":30,"laugh":8}',
        commentsCount: 12,
        sharesCount: 10,
        isDuel: false,
        authorId: users[2].id,
      },
    }),
    prisma.clip.create({
      data: {
        description: 'Акапелла в метро 🎤 #музыка #пение',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Оригинал',
        musicArtist: 'anna_v',
        reactions: '{"heart":40,"fire":20}',
        commentsCount: 15,
        sharesCount: 12,
        authorId: users[3].id,
      },
    }),
    prisma.clip.create({
      data: {
        description: 'Танцевальный баттл! 🔥 VS @dasha_k #дуэль',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Battle Beat',
        musicArtist: 'DanceDJ',
        reactions: '{"fire":35,"laugh":5}',
        commentsCount: 20,
        sharesCount: 15,
        isDuel: true,
        authorId: users[9].id,
      },
    }),
    prisma.clip.create({
      data: {
        description: 'Прибытие в Тбилиси! 🇬🇪 #путешествие #влог',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Travel Vibes',
        musicArtist: 'WorldBeats',
        reactions: '{"heart":15,"fire":8}',
        commentsCount: 4,
        sharesCount: 3,
        authorId: users[5].id,
      },
    }),
    prisma.clip.create({
      data: {
        description: 'Лучший гол сезона! ⚽ #футбол #гол',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Goal Celebration',
        musicArtist: 'SportBeats',
        reactions: '{"fire":22,"hundred":10}',
        commentsCount: 9,
        sharesCount: 7,
        authorId: users[6].id,
      },
    }),
    prisma.clip.create({
      data: {
        description: 'Рецепт за 30 секунд: сырники 🧀 #еда #рецепт',
        thumbnailUrl: '',
        videoUrl: '',
        musicTrack: 'Kitchen Vibes',
        musicArtist: 'FoodBeats',
        reactions: '{"heart":18,"fire":6}',
        commentsCount: 8,
        sharesCount: 11,
        authorId: users[7].id,
      },
    }),
  ])

  console.log(`✅ Создано ${clips.length} клипов`)

  // ==================== STORIES ====================
  const now = new Date()
  const expiresAt = new Date(now.getTime() + 24 * 60 * 60 * 1000)

  const stories = await Promise.all([
    prisma.story.create({
      data: {
        type: 'image',
        url: '',
        text: 'Доброе утро, Москва! ☀️',
        authorId: users[0].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'image',
        url: '',
        text: 'Процесс рисования 🎨',
        authorId: users[1].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'video',
        url: '',
        text: 'Стрим через час! 🎮',
        authorId: users[2].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'image',
        url: '',
        text: 'Студийная запись 🎵',
        authorId: users[3].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'text',
        url: '',
        text: 'Кто на связи? 💻',
        authorId: users[4].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'image',
        url: '',
        text: 'Горный вид 🏔️',
        authorId: users[5].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'video',
        url: '',
        text: 'Разминка перед игрой ⚽',
        authorId: users[6].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'image',
        url: '',
        text: 'Мой завтрак 🍳',
        authorId: users[7].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'text',
        url: '',
        text: 'Сессия началась 📚',
        authorId: users[8].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'video',
        url: '',
        text: 'Репетиция 💃',
        authorId: users[9].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'image',
        url: '',
        text: 'Ночной город 🌃',
        authorId: users[0].id,
        expiresAt,
      },
    }),
    prisma.story.create({
      data: {
        type: 'text',
        url: '',
        text: 'Новый арт скоро! ✨',
        authorId: users[1].id,
        expiresAt,
      },
    }),
  ])

  console.log(`✅ Создано ${stories.length} историй`)

  // ==================== FOLLOWS ====================
  const followPairs = [
    [0, 1], [0, 2], [0, 3], [0, 5],
    [1, 0], [1, 3], [1, 9],
    [2, 0], [2, 4], [2, 6],
    [3, 0], [3, 1], [3, 5], [3, 9],
    [4, 0], [4, 2],
    [5, 0], [5, 1], [5, 3],
    [6, 0], [6, 2], [6, 5],
    [7, 0], [7, 1], [7, 3], [7, 5],
    [8, 0], [8, 4], [8, 2],
    [9, 0], [9, 1], [9, 3], [9, 6],
  ]

  for (const [followerIdx, followingIdx] of followPairs) {
    await prisma.follow.create({
      data: {
        followerId: users[followerIdx].id,
        followingId: users[followingIdx].id,
      },
    })
  }

  console.log(`✅ Создано ${followPairs.length} подписок`)

  // ==================== CHATS ====================
  const chat1 = await prisma.chat.create({
    data: {
      type: 'private',
      name: '',
      avatar: '',
      lastMessage: 'Привет! Как дела?',
      lastMessageAt: new Date(now.getTime() - 5 * 60 * 1000),
      members: {
        create: [
          { userId: users[0].id, role: 'member' },
          { userId: users[1].id, role: 'member' },
        ],
      },
    },
  })

  const chat2 = await prisma.chat.create({
    data: {
      type: 'private',
      name: '',
      avatar: '',
      lastMessage: 'Стрим сегодня?',
      lastMessageAt: new Date(now.getTime() - 30 * 60 * 1000),
      members: {
        create: [
          { userId: users[0].id, role: 'member' },
          { userId: users[2].id, role: 'member' },
        ],
      },
    },
  })

  const chat3 = await prisma.chat.create({
    data: {
      type: 'group',
      name: 'Творческая тусовка 🎨',
      avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=creative',
      lastMessage: 'Кто рисует сегодня?',
      lastMessageAt: new Date(now.getTime() - 15 * 60 * 1000),
      members: {
        create: [
          { userId: users[0].id, role: 'admin' },
          { userId: users[1].id, role: 'member' },
          { userId: users[3].id, role: 'member' },
          { userId: users[9].id, role: 'member' },
        ],
      },
    },
  })

  const chat4 = await prisma.chat.create({
    data: {
      type: 'private',
      name: '',
      avatar: '',
      lastMessage: 'Рецепт получил, спасибо!',
      lastMessageAt: new Date(now.getTime() - 2 * 60 * 60 * 1000),
      members: {
        create: [
          { userId: users[0].id, role: 'member' },
          { userId: users[7].id, role: 'member' },
        ],
      },
    },
  })

  const chat5 = await prisma.chat.create({
    data: {
      type: 'group',
      name: 'Геймеры 🎮',
      avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=gaming',
      lastMessage: 'GG! Завтра в 20:00?',
      lastMessageAt: new Date(now.getTime() - 1 * 60 * 60 * 1000),
      members: {
        create: [
          { userId: users[2].id, role: 'admin' },
          { userId: users[4].id, role: 'member' },
          { userId: users[6].id, role: 'member' },
          { userId: users[8].id, role: 'member' },
        ],
      },
    },
  })

  const chat6 = await prisma.chat.create({
    data: {
      type: 'channel',
      name: 'Новости Точки 📱',
      avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=tochka',
      lastMessage: 'Обновление 4.1 уже доступно!',
      lastMessageAt: new Date(now.getTime() - 45 * 60 * 1000),
      members: {
        create: users.map((u) => ({
          userId: u.id,
          role: 'member',
        })),
      },
    },
  })

  console.log('✅ Создано 6 чатов')

  // ==================== MESSAGES ====================
  const messages = [
    // Chat 1 - Алексей & Мария
    { chatId: chat1.id, senderId: users[0].id, text: 'Привет, Мария! 👋', type: 'text' },
    { chatId: chat1.id, senderId: users[1].id, text: 'Привет! Как дела? 😊', type: 'text' },
    { chatId: chat1.id, senderId: users[0].id, text: 'Отлично! Видела мой новый пост?', type: 'text' },
    { chatId: chat1.id, senderId: users[1].id, text: 'Да, классный закат! 🌅', type: 'text' },
    { chatId: chat1.id, senderId: users[0].id, text: 'Спасибо! Давай как-нибудь вместе поснимаем', type: 'text' },
    { chatId: chat1.id, senderId: users[1].id, text: 'Было бы здорово! 📸', type: 'text' },

    // Chat 2 - Алексей & Дмитрий
    { chatId: chat2.id, senderId: users[2].id, text: 'Стрим сегодня?', type: 'text' },
    { chatId: chat2.id, senderId: users[0].id, text: 'Да, в 20:00! Залетай', type: 'text' },
    { chatId: chat2.id, senderId: users[2].id, text: 'Ок, буду! 🎮', type: 'text' },

    // Chat 3 - Творческая тусовка
    { chatId: chat3.id, senderId: users[1].id, text: 'Кто рисует сегодня?', type: 'text' },
    { chatId: chat3.id, senderId: users[3].id, text: 'Я пишу песню! 🎵', type: 'text' },
    { chatId: chat3.id, senderId: users[9].id, text: 'А я танец ставлю 💃', type: 'text' },
    { chatId: chat3.id, senderId: users[0].id, text: 'Все такие продуктивные! 👏', type: 'text' },

    // Chat 5 - Геймеры
    { chatId: chat5.id, senderId: users[2].id, text: 'GG! Завтра в 20:00?', type: 'text' },
    { chatId: chat5.id, senderId: users[4].id, text: 'Я буду!', type: 'text' },
    { chatId: chat5.id, senderId: users[6].id, text: 'После тренировки зайду', type: 'text' },
    { chatId: chat5.id, senderId: users[8].id, text: 'Попробую, если сессия позволит 😅', type: 'text' },

    // Chat 6 - Новости Точки
    { chatId: chat6.id, senderId: users[0].id, text: '🎉 Обновление 4.1 уже доступно! Новые стикеры, улучшенный мессенджер и режим Beacon!', type: 'text' },
    { chatId: chat6.id, senderId: users[0].id, text: 'Подробности в разделе "Что нового" 📱', type: 'text' },
  ]

  for (const msg of messages) {
    await prisma.message.create({ data: msg })
  }

  console.log(`✅ Создано ${messages.length} сообщений`)

  // ==================== PRODUCTS ====================
  const products = await Promise.all([
    prisma.product.create({
      data: {
        title: 'Стикерпак «Котики» 🐱',
        description: '40 уникальных стикеров с милыми котиками для чатов',
        price: 9900,
        pricePoints: 500,
        sellerId: users[0].id,
        images: '[]',
        category: 'stickers',
        rating: 4.8,
        reviewsCount: 23,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Аватар «Неон» ✨',
        description: 'Стильная неоновая рамка для вашего аватара',
        price: 4900,
        pricePoints: 250,
        sellerId: users[1].id,
        images: '[]',
        category: 'avatars',
        rating: 4.5,
        reviewsCount: 15,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Тема «Тёмная материя» 🌌',
        description: 'Тёмная тема оформления для профиля с космическими обоями',
        price: 14900,
        pricePoints: 750,
        sellerId: users[4].id,
        images: '[]',
        category: 'themes',
        rating: 4.9,
        reviewsCount: 42,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Музыкальный пак «Чилл» 🎧',
        description: '10 спокойных треков для фона в клипах',
        price: 19900,
        pricePoints: 1000,
        sellerId: users[3].id,
        images: '[]',
        category: 'music',
        rating: 4.7,
        reviewsCount: 18,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Фильтр «Винтаж» 📷',
        description: 'Ретро-фильтр для фото и видео в клипах',
        price: 7900,
        pricePoints: 400,
        sellerId: users[1].id,
        images: '[]',
        category: 'filters',
        rating: 4.3,
        reviewsCount: 9,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Бейдж «Первопроходец» 🏆',
        description: 'Уникальный бейдж для профиля — только для первых 1000 пользователей',
        price: 0,
        pricePoints: 2000,
        sellerId: users[0].id,
        images: '[]',
        category: 'badges',
        rating: 5.0,
        reviewsCount: 67,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Стикерпак «Еда» 🍕',
        description: '30 стикеров с аппетитной едой и напитками',
        price: 7900,
        pricePoints: 400,
        sellerId: users[7].id,
        images: '[]',
        category: 'stickers',
        rating: 4.6,
        reviewsCount: 31,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Рамка «Золото» 🪙',
        description: 'Золотая рамка для аватара — подчеркните свой статус',
        price: 24900,
        pricePoints: 1250,
        sellerId: users[0].id,
        images: '[]',
        category: 'avatars',
        rating: 4.4,
        reviewsCount: 12,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Музыкальный пак «Энергия» ⚡',
        description: '8 динамичных треков для спортивных и активных клипов',
        price: 17900,
        pricePoints: 900,
        sellerId: users[3].id,
        images: '[]',
        category: 'music',
        rating: 4.8,
        reviewsCount: 25,
        inStock: true,
      },
    }),
    prisma.product.create({
      data: {
        title: 'Тема «Океан» 🌊',
        description: 'Голубая тема с морскими волнами и расслабляющей анимацией',
        price: 14900,
        pricePoints: 750,
        sellerId: users[5].id,
        images: '[]',
        category: 'themes',
        rating: 4.6,
        reviewsCount: 20,
        inStock: true,
      },
    }),
  ])

  console.log(`✅ Создано ${products.length} товаров`)

  // ==================== NOTIFICATIONS ====================
  const notifications = [
    { userId: users[0].id, type: 'social', icon: '🔥', title: 'Новый лайк', text: 'Мария оценила ваш пост про закат' },
    { userId: users[0].id, type: 'social', icon: '💬', title: 'Новый комментарий', text: 'Дмитрий прокомментировал: "Классный вид!"' },
    { userId: users[0].id, type: 'system', icon: '🏆', title: 'Уровень Kodex', text: 'Поздравляем! Вы достигли 5 уровня Kodex' },
    { userId: users[0].id, type: 'social', icon: '👤', title: 'Новый подписчик', text: 'Екатерина подписалась на вас' },
    { userId: users[1].id, type: 'social', icon: '🔥', title: 'Популярно!', text: 'Ваш пост набрал 100+ реакций' },
    { userId: users[1].id, type: 'social', icon: '💬', title: 'Новый комментарий', text: 'Алексей: "Потрясающая работа!"' },
    { userId: users[2].id, type: 'promo', icon: '🎮', title: 'Кибертурнир', text: 'Регистрация на турнир открывается завтра!' },
    { userId: users[2].id, type: 'social', icon: '👤', title: 'Новый подписчик', text: 'Игорь подписался на вас' },
    { userId: users[3].id, type: 'social', icon: '🎵', title: 'Тренд!', text: 'Ваш кавер попал в раздел "Популярное"' },
    { userId: users[3].id, type: 'system', icon: '⭐', title: 'Бейдж получен', text: 'Вы получили бейдж "Музыкант"' },
    { userId: users[4].id, type: 'social', icon: '🤝', title: 'Запрос', text: '3 человека хотят ваш скрипт' },
    { userId: users[5].id, type: 'social', icon: '🔥', title: 'Вирусно!', text: 'Ваш пост про Грузию набрал 500+ реакций' },
    { userId: users[5].id, type: 'promo', icon: '✈️', title: 'Акция', text: 'Скидка 30% на Плюс для путешественников!' },
    { userId: users[6].id, type: 'social', icon: '⚽', title: 'Событие', text: 'Завтра матч в 18:00!' },
    { userId: users[7].id, type: 'social', icon: '🍝', title: 'Популярный рецепт', text: 'Ваш борщ в топе недели!' },
    { userId: users[8].id, type: 'system', icon: '🎓', title: 'Бейдж получен', text: 'Вы получили бейдж "Отличник"' },
    { userId: users[8].id, type: 'social', icon: '🤝', title: 'Новые подписчики', text: '5 новых подписчиков за неделю' },
    { userId: users[9].id, type: 'social', icon: '💃', title: 'Дуэль!', text: 'Ваш танцевальный клип вызвали на дуэль!' },
  ]

  for (const notif of notifications) {
    await prisma.notification.create({ data: notif })
  }

  console.log(`✅ Создано ${notifications.length} уведомлений`)

  // ==================== COMMENTS ====================
  const commentsData = [
    { text: 'Потрясающий закат! 😍', authorId: users[1].id, postId: posts[0].id },
    { text: 'Москва прекрасна вечером!', authorId: users[5].id, postId: posts[0].id },
    { text: 'Какой талант! 🎨', authorId: users[0].id, postId: posts[1].id },
    { text: 'Поделись процессом?', authorId: users[3].id, postId: posts[1].id },
    { text: 'Обязательно приду! 🎮', authorId: users[4].id, postId: posts[2].id },
    { text: 'Жду не дождусь!', authorId: users[8].id, postId: posts[2].id },
    { text: 'Песня будет хит! 🔥', authorId: users[0].id, postId: posts[3].id },
    { text: 'Когда релиз?', authorId: users[9].id, postId: posts[3].id },
    { text: 'Поделись скриптом! 🙏', authorId: users[2].id, postId: posts[4].id },
    { text: 'Грузия — любовь! ❤️', authorId: users[0].id, postId: posts[5].id },
    { text: 'Хочу туда!', authorId: users[7].id, postId: posts[5].id },
    { text: 'Молодец! 💪', authorId: users[0].id, postId: posts[6].id },
    { text: 'Борщ — это святое! 🍲', authorId: users[2].id, postId: posts[7].id },
    { text: 'Рецепт зажарки в студию!', authorId: users[0].id, postId: posts[7].id },
    { text: 'Красавчик! 🎉', authorId: users[0].id, postId: posts[8].id },
    { text: 'Повторю танец! 💃', authorId: users[5].id, postId: posts[9].id },
  ]

  for (const comment of commentsData) {
    await prisma.comment.create({ data: comment })
  }

  console.log(`✅ Создано ${commentsData.length} комментариев`)

  // ==================== LIKES ====================
  const likesData = [
    { userId: users[0].id, postId: posts[1].id, type: 'fire' },
    { userId: users[0].id, postId: posts[3].id, type: 'heart' },
    { userId: users[1].id, postId: posts[0].id, type: 'fire' },
    { userId: users[1].id, postId: posts[2].id, type: 'hundred' },
    { userId: users[2].id, postId: posts[0].id, type: 'heart' },
    { userId: users[2].id, postId: posts[3].id, type: 'fire' },
    { userId: users[3].id, postId: posts[1].id, type: 'heart' },
    { userId: users[3].id, postId: posts[5].id, type: 'fire' },
    { userId: users[4].id, postId: posts[2].id, type: 'fire' },
    { userId: users[5].id, postId: posts[0].id, type: 'fire' },
    { userId: users[5].id, postId: posts[3].id, type: 'heart' },
    { userId: users[6].id, postId: posts[6].id, type: 'fire' },
    { userId: users[7].id, postId: posts[5].id, type: 'heart' },
    { userId: users[8].id, postId: posts[4].id, type: 'handshake' },
    { userId: users[9].id, postId: posts[9].id, type: 'fire' },
  ]

  for (const like of likesData) {
    await prisma.like.create({ data: like })
  }

  console.log(`✅ Создано ${likesData.length} лайков`)

  console.log('\n🎉 Заполнение базы данных завершено!')
  console.log(`📊 Итого: ${users.length} пользователей, ${posts.length} постов, ${clips.length} клипов, ${stories.length} историй, 6 чатов, ${messages.length} сообщений, ${products.length} товаров, ${notifications.length} уведомлений, ${followPairs.length} подписок, ${commentsData.length} комментариев, ${likesData.length} лайков`)
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении БД:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
