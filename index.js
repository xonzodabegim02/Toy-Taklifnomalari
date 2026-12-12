/* ==========================================================================
   VELORA INVITE — 2026–2027 PREMIUM WEDDING & INVITATION STUDIO
   Complete Application Logic (30 Unique Products, 3 Languages, Dark/Light,
   Real-Time Invitation Studio Editor, PNG/JPG/PDF Export, Cart & Orders)
   ========================================================================== */

// 1. 30 UNIQUE INVITATION PRODUCTS (Every single item has a distinct image URL)
const PRODUCTS = [
  // A. QOG'OZ TAKLIFNOMALAR (10)
  {
    id: 1,
    category: "paper",
    tier: "LUXURY",
    price: 260000,
    popular: 99,
    collections: ["new2027", "luxury", "bestseller", "exclusive"],
    img: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Royal Acrylic", ru: "Royal Acrylic (Королевский акрил)", en: "Royal Acrylic" },
    desc: {
      uz: "2 mm qalinlikdagi shaffof organik akrilga oltin folga bilan yozilgan hashamatli taklifnoma.",
      ru: "Роскошное приглашение из прозрачного акрила 2 мм с тиснением золотой фольгой.",
      en: "Luxury 2mm crystal-clear organic acrylic invitation with hot gold foil calligraphy."
    },
    specs: {
      material: "Shaffof Akril (2 mm) + Oltin folga",
      size: "15 x 21 sm",
      extras: "Oltin mum muhr, baxmal konvert, maxsus qadoq"
    }
  },
  {
    id: 2,
    category: "paper",
    tier: "PREMIUM",
    price: 135000,
    popular: 94,
    collections: ["new2027", "bestseller"],
    img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Pearl Wedding", ru: "Pearl Wedding (Жемчужная свадьба)", en: "Pearl Wedding" },
    desc: {
      uz: "Marvarid jiloli Italiya dizaynerlik qog‘ozidan tayyorlangan nafis to‘y taklifnomasi.",
      ru: "Изысканное приглашение из итальянской дизайнерской бумаги с жемчужным отливом.",
      en: "Refined wedding invitation crafted from pearlescent Italian cotton-blend paper."
    },
    specs: {
      material: "Italiya marvarid qog‘ozi (350 g/m²)",
      size: "14 x 20 sm",
      extras: "Ipak lenta, marvarid konvert"
    }
  },
  {
    id: 3,
    category: "paper",
    tier: "LUXURY",
    price: 290000,
    popular: 96,
    collections: ["luxury", "exclusive"],
    img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Velvet Touch", ru: "Velvet Touch (Бархатное прикосновение)", en: "Velvet Touch" },
    desc: {
      uz: "Yumshoq qirollik baxmali va oltin bo‘rtma naqshlar bilan bezatilgan eksklyuziv model.",
      ru: "Эксклюзивная модель с отделкой из королевского бархата и золотым тиснением.",
      en: "Exclusive soft-touch royal velvet suite adorned with embossed gold filigree."
    },
    specs: {
      material: "Qirollik baxmali + 450 g/m² karton",
      size: "16 x 22 sm",
      extras: "Baxmal g‘ilof, oltin muhr, maxsus quti"
    }
  },
  {
    id: 4,
    category: "paper",
    tier: "PREMIUM",
    price: 155000,
    popular: 95,
    collections: ["new2027", "bestseller", "luxury"],
    img: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Golden Seal", ru: "Golden Seal (Золотая печать)", en: "Golden Seal" },
    desc: {
      uz: "Qo‘lda quyilgan haqiqiy oltin mum muhr va paxta qog‘ozli klassik taklifnoma.",
      ru: "Классическое приглашение из хлопковой бумаги с сургучной печатью ручной работы.",
      en: "Classic cotton-rag invitation sealed with a hand-poured antique gold wax stamp."
    },
    specs: {
      material: "100% Paxta qog‘ozi (400 g/m²)",
      size: "15 x 21 sm",
      extras: "Qo‘l mehnati oltin muhr, vellum o‘ram"
    }
  },
  {
    id: 5,
    category: "paper",
    tier: "ELEGANT",
    price: 85000,
    popular: 91,
    collections: ["new2027"],
    img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Floral Dream", ru: "Floral Dream (Цветочная мечта)", en: "Floral Dream" },
    desc: {
      uz: "Oq atirgullar akvarel tasviri va shaffof kalka qog‘ozli romantik taklifnoma.",
      ru: "Романтичное приглашение с акварельными белыми розами и прозрачной калькой.",
      en: "Romantic white-rose watercolor suite wrapped in translucent botanical vellum."
    },
    specs: {
      material: "Akvarel qog‘oz (300 g/m²) + Vellum",
      size: "14 x 19 sm",
      extras: "Quritilgan gul yaprog‘i, krem konvert"
    }
  },
  {
    id: 6,
    category: "paper",
    tier: "PREMIUM",
    price: 170000,
    popular: 89,
    collections: ["luxury"],
    img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Lace Elegance", ru: "Lace Elegance (Кружевная элегантность)", en: "Lace Elegance" },
    desc: {
      uz: "Lazer kesimli nafis fransuz danteli ko‘rinishidagi hashamatli konvertli to‘plam.",
      ru: "Роскошный комплект с конвертом из ажурного кружева лазерной резки.",
      en: "Intricate laser-cut French lace pocket invitation with ivory satin ribbon."
    },
    specs: {
      material: "Dantel kesimli marvarid karton (380 g/m²)",
      size: "15 x 15 sm",
      extras: "Satin lenta, marvarid bezak"
    }
  },
  {
    id: 7,
    category: "paper",
    tier: "EXCLUSIVE",
    price: 480000,
    popular: 98,
    collections: ["exclusive", "luxury", "new2027"],
    img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Crystal Invitation", ru: "Crystal Invitation (Хрустальное приглашение)", en: "Crystal Invitation" },
    desc: {
      uz: "Qirrali kristall akril, Swarovski toshlari va shaxsiy monogrammali VIP quti.",
      ru: "Граненый хрустальный акрил, кристаллы и VIP-шкатулка с монограммой.",
      en: "Beveled crystal-edge acrylic plaque accented with crystals in a keepsake box."
    },
    specs: {
      material: "Qirrali Kristall Akril (4 mm)",
      size: "17 x 23 sm",
      extras: "VIP sovg‘a qutisi, oltin monogramma"
    }
  },
  {
    id: 8,
    category: "paper",
    tier: "LUXURY",
    price: 230000,
    popular: 93,
    collections: ["luxury", "bestseller"],
    img: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Silk Envelope", ru: "Silk Envelope (Шелковый конверт)", en: "Silk Envelope" },
    desc: {
      uz: "Tabiiy shoyi mato bilan qoplangan konvert va kalligrafik matnli taklifnoma.",
      ru: "Конверт, обтянутый натуральным шелком, с каллиграфическим текстом.",
      en: "Hand-wrapped pure raw silk envelope paired with gold-edged deckle paper."
    },
    specs: {
      material: "Tabiiy ipak + Paxta karton (400 g/m²)",
      size: "15 x 21 sm",
      extras: "Ipak lenta, oltin muhr"
    }
  },
  {
    id: 9,
    category: "paper",
    tier: "STANDARD",
    price: 42000,
    popular: 87,
    collections: ["bestseller"],
    img: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Minimal Love", ru: "Minimal Love (Минимализм любви)", en: "Minimal Love" },
    desc: {
      uz: "Zamonaviy 2027 minimalizm uslubidagi toza tipografik krem rangli taklifnoma.",
      ru: "Современное минималистичное приглашение 2027 с чистой типографикой.",
      en: "Modern 2027 editorial minimalist invitation on warm ivory textured cardstock."
    },
    specs: {
      material: "Mat krem karton (320 g/m²)",
      size: "13 x 18 sm",
      extras: "Kraft yoki krem konvert"
    }
  },
  {
    id: 10,
    category: "paper",
    tier: "ELEGANT",
    price: 78000,
    popular: 88,
    collections: ["new2027"],
    img: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Vintage Romance", ru: "Vintage Romance (Винтажный романс)", en: "Vintage Romance" },
    desc: {
      uz: "Qo‘lda yirtilgan qirrali (deckle edge) qog‘oz va vintaj kalligrafiyali taklifnoma.",
      ru: "Бумага с рваным краем ручной работы и винтажной каллиграфией.",
      en: "Handmade deckle-edge paper featuring timeless vintage European calligraphy."
    },
    specs: {
      material: "Qo‘l mehnati Deckle-edge (350 g/m²)",
      size: "14 x 20 sm",
      extras: "Vintaj ip, mum muhr"
    }
  },

  // B. ONLINE TAKLIFNOMALAR (8)
  {
    id: 11,
    category: "online",
    tier: "PREMIUM",
    price: 150000,
    popular: 95,
    collections: ["online", "new2027", "bestseller"],
    img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Digital Wedding", ru: "Digital Wedding (Цифровое приглашение)", en: "Digital Wedding" },
    desc: {
      uz: "Mobil qurilmalarga moslashgan, lokatsiya xaritasi va foto galereyali elektron taklifnoma.",
      ru: "Адаптивное электронное приглашение с картой локации и фотогалереей.",
      en: "Mobile-first digital wedding card with one-tap GPS map and photo gallery."
    },
    specs: {
      material: "Web sahifa + Mobil versiya",
      size: "Responsive (Barcha ekranlar)",
      extras: "Google/Yandex xarita, foto galereya"
    }
  },
  {
    id: 12,
    category: "online",
    tier: "ELEGANT",
    price: 90000,
    popular: 90,
    collections: ["online"],
    img: "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Animated Love", ru: "Animated Love (Анимированная любовь)", en: "Animated Love" },
    desc: {
      uz: "Konvert ochilish animatsiyasi va gullar uchishi effektiga ega nafis elektron kartochka.",
      ru: "Элегантная карточка с анимацией открытия конверта и лепестков роз.",
      en: "Graceful envelope-opening animation accompanied by floating floral petals."
    },
    specs: {
      material: "HTML5 / Lottie Animatsiya",
      size: "Full HD / Mobil",
      extras: "Silliq animatsiya, shaxsiy havola"
    }
  },
  {
    id: 13,
    category: "online",
    tier: "LUXURY",
    price: 240000,
    popular: 94,
    collections: ["online", "luxury"],
    img: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Video Invitation", ru: "Video Invitation (Видео-приглашение)", en: "Video Invitation" },
    desc: {
      uz: "Juftlik suratlari, romantik musiqa va kinematografik titrlar bilan 4K video taklifnoma.",
      ru: "Кинематографичное 4K видео-приглашение с фото пары и романтической музыкой.",
      en: "Cinematic 4K video invitation blending couple portraits, music, and titles."
    },
    specs: {
      material: "4K MP4 Video (60 soniya)",
      size: "16:9 va 9:16 formatlar",
      extras: "Individual musiqa va rang korreksiyasi"
    }
  },
  {
    id: 14,
    category: "online",
    tier: "PREMIUM",
    price: 175000,
    popular: 92,
    collections: ["online", "new2027"],
    img: "https://images.unsplash.com/photo-1525258946800-98cfd641d0de?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Interactive Wedding", ru: "Interactive Wedding (Интерактив)", en: "Interactive Wedding" },
    desc: {
      uz: "To‘y dasturi, dress-kod palitrasi va mehmonlar uchun interaktiv savol-javob sahifasi.",
      ru: "Интерактивная страница с таймингом свадьбы, дресс-кодом и анкетой гостя.",
      en: "Interactive timeline, dress-code color swatches, and guest wishlist portal."
    },
    specs: {
      material: "Interaktiv Web Ilova",
      size: "Barcha qurilmalar",
      extras: "Dress-code palitrasi, dastur jadvali"
    }
  },
  {
    id: 15,
    category: "online",
    tier: "EXCLUSIVE",
    price: 550000,
    popular: 97,
    collections: ["online", "exclusive", "luxury"],
    img: "https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Luxury Website", ru: "Luxury Website (Персональный сайт)", en: "Luxury Website" },
    desc: {
      uz: "Shaxsiy domenli, Love Story bo‘limi, RSVP bazasi va foto-albomli to‘liq to‘y veb-sayti.",
      ru: "Полноценный свадебный сайт с личным доменом, Love Story, RSVP и фотоальбомом.",
      en: "Bespoke multi-section wedding website with custom domain, Love Story & RSVP."
    },
    specs: {
      material: "Shaxsiy veb-sayt (.uz / .com)",
      size: "Desktop + Mobile",
      extras: "RSVP boshqaruv paneli, 1 yil hosting"
    }
  },
  {
    id: 16,
    category: "online",
    tier: "STANDARD",
    price: 45000,
    popular: 86,
    collections: ["online"],
    img: "https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21e?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Countdown Love", ru: "Countdown Love (Таймер до свадьбы)", en: "Countdown Love" },
    desc: {
      uz: "To‘y kunigacha qolgan kun, soat va daqiqalarni jonli ko‘rsatuvchi nafis sahifa.",
      ru: "Изящная страница с живым обратным отсчетом дней и часов до торжества.",
      en: "Live real-time countdown timer card counting down every second to your big day."
    },
    specs: {
      material: "Jonli Taymer + Elektron karta",
      size: "Mobil moslashuvchan",
      extras: "Kalendarga saqlash tugmasi"
    }
  },
  {
    id: 17,
    category: "online",
    tier: "ELEGANT",
    price: 88000,
    popular: 91,
    collections: ["online", "bestseller"],
    img: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=800&q=85",
    name: { uz: "RSVP Invitation", ru: "RSVP Invitation (С подтверждением гостей)", en: "RSVP Invitation" },
    desc: {
      uz: "Mehmonlar tashrifini tasdiqlashi va nechta kishi kelishini belgilashi mumkin bo‘lgan tizim.",
      ru: "Приглашение с онлайн-формой подтверждения присутствия гостей.",
      en: "Smart RSVP invitation collecting guest attendance and dietary preferences."
    },
    specs: {
      material: "Online RSVP Forma",
      size: "Mobil + Desktop",
      extras: "Telegramga bildirishnoma integratsiyasi"
    }
  },
  {
    id: 18,
    category: "online",
    tier: "PREMIUM",
    price: 120000,
    popular: 89,
    collections: ["online"],
    img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Music Invitation", ru: "Music Invitation (Музыкальное приглашение)", en: "Music Invitation" },
    desc: {
      uz: "Sahifa ochilishi bilan juftlikning sevimli romantik kuyi yangraydigan elektron taklifnoma.",
      ru: "Электронное приглашение с фоновой романтической мелодией при открытии.",
      en: "Melodic online invitation playing your chosen romantic soundtrack upon opening."
    },
    specs: {
      material: "Audio-vizual Web sahifa",
      size: "Mobil + Desktop",
      extras: "Istalgan musiqa yoki ovozli tabrik"
    }
  },

  // C. TELEGRAM TAKLIFNOMALAR (4)
  {
    id: 19,
    category: "telegram",
    tier: "STANDARD",
    price: 35000,
    popular: 93,
    collections: ["telegram", "bestseller"],
    img: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Telegram Wedding Card", ru: "Telegram Wedding Card", en: "Telegram Wedding Card" },
    desc: {
      uz: "Telegram guruhlar va shaxsiy chatlarda yuborish uchun yuqori tiniqlikdagi premium kartochka.",
      ru: "Премиум-карточка высокого разрешения для отправки в чатах и группах Telegram.",
      en: "High-resolution bespoke digital card optimized for crisp Telegram sharing."
    },
    specs: {
      material: "Ultra HD PNG / JPG",
      size: "1080 x 1350 px",
      extras: "Tezkor ulashish matni"
    }
  },
  {
    id: 20,
    category: "telegram",
    tier: "ELEGANT",
    price: 75000,
    popular: 92,
    collections: ["telegram", "new2027"],
    img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Telegram Animated Invite", ru: "Telegram Animated Invite", en: "Telegram Animated Invite" },
    desc: {
      uz: "Telegramda avtomatik aylanib turuvchi (GIF / MP4) oltin jiloli animatsion taklifnoma.",
      ru: "Зацикленное анимационное приглашение (GIF/MP4) с золотым сиянием для Telegram.",
      en: "Seamless looping gold-shimmer motion invite crafted specifically for Telegram."
    },
    specs: {
      material: "Loop MP4 / GIF (60 FPS)",
      size: "1080 x 1350 px",
      extras: "Oltin uchqun animatsiyasi"
    }
  },
  {
    id: 21,
    category: "telegram",
    tier: "PREMIUM",
    price: 115000,
    popular: 90,
    collections: ["telegram"],
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Telegram Video Story", ru: "Telegram Video Story", en: "Telegram Video Story" },
    desc: {
      uz: "Telegram Stories uchun maxsus 9:16 formatdagi musiqali va kalligrafik video taklifnoma.",
      ru: "Вертикальное видео-приглашение 9:16 с музыкой для Telegram Stories.",
      en: "Vertical 9:16 musical calligraphy motion story tailored for Telegram Stories."
    },
    specs: {
      material: "Vertical Full HD MP4",
      size: "1080 x 1920 px (9:16)",
      extras: "Musiqali bezak, sana taymeri"
    }
  },
  {
    id: 22,
    category: "telegram",
    tier: "LUXURY",
    price: 210000,
    popular: 94,
    collections: ["telegram", "luxury"],
    img: "https://images.unsplash.com/photo-1505932794465-147d1f1b2c97?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Telegram Premium Invitation", ru: "Telegram Premium Invitation", en: "Telegram Premium Invitation" },
    desc: {
      uz: "Telegram Mini-App ko‘rinishidagi interaktiv tugmali va lokatsiyali VIP taklifnoma to‘plami.",
      ru: "VIP-приглашение в формате Telegram Mini-App с интерактивными кнопками и картой.",
      en: "Interactive Telegram Mini-App invitation suite with RSVP buttons and venue map."
    },
    specs: {
      material: "Telegram WebApp + Video karta",
      size: "9:16 + WebApp",
      extras: "Lokatsiya tugmasi, RSVP"
    }
  },

  // D. INSTAGRAM TAKLIFNOMALAR (4)
  {
    id: 23,
    category: "instagram",
    tier: "STANDARD",
    price: 40000,
    popular: 91,
    collections: ["instagram"],
    img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Instagram Story Invite", ru: "Instagram Story Invite", en: "Instagram Story Invite" },
    desc: {
      uz: "Instagram Stories estetikasiga mos, nafis shrift va gullar bilan bezatilgan 9:16 dizayn.",
      ru: "Эстетичный дизайн 9:16 для Instagram Stories с изящными шрифтами и цветами.",
      en: "Aesthetic 9:16 Instagram Story invitation styled with modern editorial serif fonts."
    },
    specs: {
      material: "High-Res PNG (9:16)",
      size: "1080 x 1920 px",
      extras: "Lokatsiya stiker joyi"
    }
  },
  {
    id: 24,
    category: "instagram",
    tier: "PREMIUM",
    price: 145000,
    popular: 95,
    collections: ["instagram", "new2027", "bestseller"],
    img: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Instagram Wedding Reel", ru: "Instagram Wedding Reel", en: "Instagram Wedding Reel" },
    desc: {
      uz: "Trenddagi musiqiy ritmga moslangan dinamik va romantik Instagram Reels taklifnomasi.",
      ru: "Динамичный и романтичный свадебный Reels под трендовую музыку Instagram.",
      en: "Trend-synced romantic wedding Reels video crafted for maximum aesthetic impact."
    },
    specs: {
      material: "4K 60fps Reels Video",
      size: "1080 x 1920 px",
      extras: "Love Story kadrlar montaji"
    }
  },
  {
    id: 25,
    category: "instagram",
    tier: "ELEGANT",
    price: 65000,
    popular: 88,
    collections: ["instagram"],
    img: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Instagram Post Invitation", ru: "Instagram Post Invitation", en: "Instagram Post Invitation" },
    desc: {
      uz: "Instagram lenta (4:5) uchun karusel formatidagi ko‘p sahifali hashamatli e'lon.",
      ru: "Многостраничная карусель 4:5 для ленты Instagram в роскошном стиле.",
      en: "Multi-slide 4:5 Instagram carousel announcement with seamless visual transitions."
    },
    specs: {
      material: "3 ta karusel slayd (4:5)",
      size: "1080 x 1350 px",
      extras: "Savatcha / Dastur slaydi"
    }
  },
  {
    id: 26,
    category: "instagram",
    tier: "ELEGANT",
    price: 85000,
    popular: 90,
    collections: ["instagram", "new2027"],
    img: "https://images.unsplash.com/photo-1501901609772-df0848060b33?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Instagram Animated Story", ru: "Instagram Animated Story", en: "Instagram Animated Story" },
    desc: {
      uz: "Yumshoq ipak harakati va kalligrafik matn paydo bo‘lishi effektli Story video.",
      ru: "Видео-сторис с эффектом струящегося шелка и плавным появлением каллиграфии.",
      en: "Flowing silk motion background paired with animated hand-lettered calligraphy."
    },
    specs: {
      material: "Animated MP4 (15 soniya)",
      size: "1080 x 1920 px",
      extras: "Musiqali fon"
    }
  },

  // E. MAXSUS TAKLIFNOMALAR (4)
  {
    id: 27,
    category: "special",
    tier: "PREMIUM",
    price: 130000,
    popular: 92,
    collections: ["new2027"],
    img: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=85&sat=-20",
    name: { uz: "Engagement Invitation", ru: "Engagement Invitation (Помолвка)", en: "Engagement Invitation" },
    desc: {
      uz: "Unashtiruv va Fotiha to‘yi marosimlari uchun pushti oltin va marvaridli nafis taklifnoma.",
      ru: "Изысканное приглашение на помолвку в оттенках розового золота и жемчуга.",
      en: "Rose-gold and pearl invitation designed for intimate engagement celebrations."
    },
    specs: {
      material: "Marvarid qog‘oz + Pushti folga",
      size: "14 x 20 sm",
      extras: "Ipak lenta, konvert"
    }
  },
  {
    id: 28,
    category: "special",
    tier: "ELEGANT",
    price: 70000,
    popular: 89,
    collections: ["bestseller"],
    img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Birthday Invitation", ru: "Birthday Invitation (День рождения)", en: "Birthday Invitation" },
    desc: {
      uz: "Yubiley va tug‘ilgan kun kechalari uchun shampan rangli zamonaviy taklifnoma.",
      ru: "Современное приглашение в оттенке шампань для юбилеев и дней рождения.",
      en: "Champagne-hued celebration invitation for milestone birthdays and gala dinners."
    },
    specs: {
      material: "Shampan dizaynerlik karton (330 g/m²)",
      size: "13 x 18 sm",
      extras: "Oltin muhr, konvert"
    }
  },
  {
    id: 29,
    category: "special",
    tier: "ELEGANT",
    price: 68000,
    popular: 88,
    collections: ["new2027"],
    img: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Baby Shower Invitation", ru: "Baby Shower Invitation (Праздник малыша)", en: "Baby Shower Invitation" },
    desc: {
      uz: "Chaqaloq bayrami va beshik to‘yi uchun pastel moviy va yumshoq pushti taklifnoma.",
      ru: "Нежное приглашение в пастельно-голубых и розовых тонах для праздника малыша.",
      en: "Soft pastel blue and blush keepsake invitation for baby showers and arrivals."
    },
    specs: {
      material: "Paxta qog‘oz (320 g/m²)",
      size: "13 x 18 sm",
      extras: "Atlas lenta, pastel konvert"
    }
  },
  {
    id: 30,
    category: "special",
    tier: "EXCLUSIVE",
    price: 420000,
    popular: 95,
    collections: ["exclusive", "luxury"],
    img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=85",
    name: { uz: "Elegant Family Celebration", ru: "Elegant Family Celebration (Семейное торжество)", en: "Elegant Family Celebration" },
    desc: {
      uz: "Oilaviy tantanalar, kumush va oltin to‘ylar uchun maxsus qutili VIP taklifnoma.",
      ru: "VIP-приглашение в шкатулке для семейных торжеств, серебряных и золотых свадеб.",
      en: "Bespoke boxed invitation suite for grand family anniversaries and gala receptions."
    },
    specs: {
      material: "Baxmal quti + Akril/Karton",
      size: "17 x 23 sm",
      extras: "Shaxsiy oilaviy gerb, oltin muhr"
    }
  }
];

// 2. 15 STUDIO DESIGN TEMPLATES (Each with a distinct image & style preset)
const STUDIO_TEMPLATES = [
  { id: "t1", name: "Floral Romance", bg: "#FAF6F0", text: "#2C221E", frame: "double-gold", decor: "floral-corners", seal: "gold-wax", env: "champagne", img: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=500&q=80" },
  { id: "t2", name: "Royal Gold", bg: "#1E1714", text: "#E8C987", frame: "double-gold", decor: "sparkles", seal: "gold-wax", env: "champagne", img: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=500&q=80" },
  { id: "t3", name: "Pearl White", bg: "#FFFFFF", text: "#3A322E", frame: "arch-classic", decor: "botanical-top", seal: "rose-wax", env: "vellum", img: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=500&q=80" },
  { id: "t4", name: "Pink Elegance", bg: "#FDF2F4", text: "#4A2C33", frame: "double-gold", decor: "floral-corners", seal: "rose-wax", env: "dusty-rose", img: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=500&q=80" },
  { id: "t5", name: "Blue Dream", bg: "#F0F6FC", text: "#1F3247", frame: "arch-classic", decor: "sparkles", seal: "gold-wax", env: "vellum", img: "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=500&q=80" },
  { id: "t6", name: "Minimal Ivory", bg: "#F9F5EE", text: "#222222", frame: "minimal-line", decor: "none", seal: "none", env: "none", img: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=500&q=80" },
  { id: "t7", name: "Vintage Love", bg: "#F3E8D8", text: "#463525", frame: "double-gold", decor: "botanical-top", seal: "gold-wax", env: "champagne", img: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=500&q=80" },
  { id: "t8", name: "Acrylic Luxury", bg: "#FFFFFF", text: "#1E1916", frame: "double-gold", decor: "sparkles", seal: "gold-wax", env: "vellum", img: "https://images.unsplash.com/photo-1607190074257-dd4b7af0309f?auto=format&fit=crop&w=500&q=80" },
  { id: "t9", name: "Lace Wedding", bg: "#FFFDF9", text: "#3E312B", frame: "arch-classic", decor: "floral-corners", seal: "silk-ribbon", env: "champagne", img: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=500&q=80" },
  { id: "t10", name: "Silk Romance", bg: "#F7ECE6", text: "#3B2823", frame: "minimal-line", decor: "floral-corners", seal: "silk-ribbon", env: "dusty-rose", img: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=500&q=80" },
  { id: "t11", name: "Crystal Beauty", bg: "#F4F7FA", text: "#232B35", frame: "double-gold", decor: "sparkles", seal: "gold-wax", env: "vellum", img: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=500&q=80" },
  { id: "t12", name: "Garden Wedding", bg: "#F2F6F0", text: "#243524", frame: "arch-classic", decor: "botanical-top", seal: "gold-wax", env: "champagne", img: "https://images.unsplash.com/photo-1510076857177-7470076d4098?auto=format&fit=crop&w=500&q=80" },
  { id: "t13", name: "Modern Classic", bg: "#FCF9F4", text: "#1B1B1B", frame: "minimal-line", decor: "sparkles", seal: "gold-wax", env: "champagne", img: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=500&q=80" },
  { id: "t14", name: "Champagne Style", bg: "#F5EAD8", text: "#36281E", frame: "double-gold", decor: "floral-corners", seal: "gold-wax", env: "champagne", img: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=500&q=80" },
  { id: "t15", name: "Exclusive Royal", bg: "#241916", text: "#F5DEC9", frame: "arch-classic", decor: "floral-corners", seal: "gold-wax", env: "dusty-rose", img: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=500&q=80" }
];

// 3. TRANSLATIONS (UZ, RU, EN)
const I18N = {
  uz: {
    nav_home: "Bosh sahifa",
    nav_all: "Taklifnomalar",
    nav_online: "Online",
    nav_paper: "Qog‘oz",
    nav_telegram: "Telegram",
    nav_instagram: "Instagram",
    nav_create: "Taklifnoma yaratish",
    nav_about: "Biz haqimizda",
    nav_contact: "Aloqa",
    hero_title: "Har bir go‘zal hikoya bir taklifnomadan boshlanadi...",
    hero_title_2: "Shaffof akril va oltin muhrli hashamat...",
    hero_title_3: "Ipak konvertlar va oq gullar uyg‘unligi...",
    hero_subtitle: "Eng unutilmas kuningiz uchun eng betakror taklifnomalar. Your special moments deserve a beautiful invitation.",
    btn_view_collection: "Kolleksiyani ko‘rish",
    btn_create_own: "O‘z taklifnomangizni yarating",
    showcase_title: "Eksklyuziv To‘plamlar (2026–2027)",
    catalog_title: "30 ta Betakror Taklifnoma Kolleksiyasi",
    catalog_desc: "Har bir taklifnoma qo‘l mehnati, nafis dizayn va yuqori sifatli materiallar asosida yaratilgan.",
    search_placeholder: "Taklifnoma nomini qidiring...",
    cat_all: "Barcha kategoriyalar (30)",
    cat_paper: "A. Qog‘oz taklifnomalar (10)",
    cat_online: "B. Online taklifnomalar (8)",
    cat_telegram: "C. Telegram taklifnomalar (4)",
    cat_instagram: "D. Instagram taklifnomalar (4)",
    cat_special: "E. Maxsus taklifnomalar (4)",
    tier_all: "Barcha darajalar",
    sort_popular: "Mashhurlik bo‘yicha",
    sort_price_asc: "Narx: Arzondan qimmatga",
    sort_price_desc: "Narx: Qimmatdan arzonga",
    btn_details: "Batafsil",
    btn_order: "Buyurtma",
    studio_title: "O‘Z TAKLIFNOMANGIZNI YARATING",
    studio_desc: "Real vaqt rejimida o‘zingizning orzuingizdagi taklifnomani loyihalang, yuklab oling yoki buyurtma bering.",
    st_tab_info: "1. Ma'lumotlar",
    st_tab_tpl: "2. 15 Shablon",
    st_tab_style: "3. Dizayn & Format",
    lbl_bride: "Kelin ismi",
    lbl_groom: "Kuyov ismi",
    lbl_date: "To‘y sanasi",
    lbl_time: "Boshlanish vaqti",
    lbl_venue: "Restoran nomi",
    lbl_address: "To‘y manzili",
    lbl_parents: "Ota-onalar ismlari",
    lbl_invite_text: "Taklifnoma matni",
    lbl_wish: "Qo‘shimcha tilak / izoh",
    lbl_phone: "Telefon raqami",
    lbl_choose_tpl: "15 ta Eksklyuziv Dizayn Shablonidan birini tanlang:",
    lbl_format: "Taklifnoma formati",
    lbl_bg_color: "Fon rangi",
    lbl_text_color: "Matn rangi",
    lbl_font_size: "Shrift kattaligi",
    lbl_font_family: "Shrift turi",
    lbl_align: "Matn joylashuvi",
    lbl_frame: "Ramka turi",
    lbl_decor: "Gullar va dekoratsiya",
    lbl_seal: "Muhr va bezak",
    lbl_envelope: "Konvert ko‘rinishi",
    btn_share_link: "Havola",
    link_demo_note: "* Eslatma: Doimiy qisqa havolalar backend server ulanganda global saqlanadi; hozirda loyiha parametrli havola sifatida yaratiladi.",
    btn_add_custom_order: "Yaratilgan taklifnomani buyurtmaga qo‘shish",
    why_title: "Nega aynan VELORA INVITE?",
    feat_1_t: "Premium Materiallar",
    feat_1_d: "Italiya dizaynerlik qog‘ozlari, shaffof akril, tabiiy ipak lentalar va qo‘lda quyilgan oltin mum muhrlar.",
    feat_2_t: "2026–2027 Eksklyuziv Dizayn",
    feat_2_d: "Zamonaviy kalligrafiya, interaktiv online taklifnomalar, Telegram va Instagram uchun maxsus animatsiyalar.",
    feat_3_t: "Tezkor Yetkazib Berish",
    feat_3_d: "Online taklifnomalar 24 soat ichida, qog‘oz va akril kolleksiyalar O‘zbekiston bo‘ylab 2–4 kunda yetkaziladi.",
    feat_4_t: "Individual Yondashuv",
    feat_4_d: "Har bir juftlik uchun matn, shrift, rang va bezaklarni bepul moslashtirish va namuna ko‘rsatish xizmati.",
    step_1: "Dizayn tanlang yoki yarating",
    step_2: "Ma'lumotlarni kiriting",
    step_3: "Maketni tasdiqlang",
    step_4: "Tayyor taklifnomani qabul qiling",
    reviews_title: "Mijozlarimiz Fikri",
    reviews_demo_badge: "Namuna (Demo) fikrlar",
    about_title: "Biz Haqimizda",
    about_text: "Biz har bir muhim kunni o‘ziga xos va unutilmas qilishga ishonamiz. VELORA INVITE sizning eng go‘zal lahzalaringiz uchun nafis, betakror va zamonaviy taklifnomalar yaratadi.",
    stat_couples: "Baxtli juftliklar",
    stat_designs: "Eksklyuziv kolleksiyalar",
    stat_quality: "Premium sifat",
    faq_title: "Ko‘p So‘raladigan Savollar (FAQ)",
    faq_1_q: "Qog‘oz va akril taklifnomalar necha kunda tayyor bo‘ladi?",
    faq_1_a: "Dizayn tasdiqlangandan so‘ng 2 dan 4 ish kunigacha tayyorlanadi va kuryer orqali yetkazib beriladi.",
    faq_2_q: "Online, Telegram va Instagram taklifnomalar qanday ishlaydi?",
    faq_2_a: "Sizga maxsus shaxsiy havola, yuqori sifatli animatsion video (MP4) va rasm formatlari taqdim etiladi.",
    faq_3_q: "Minimal buyurtma soni nechta?",
    faq_3_a: "Qog‘oz va akril taklifnomalar uchun minimal buyurtma 20 dona. Online va ijtimoiy tarmoq taklifnomalari 1 to‘plam.",
    faq_4_q: "Yetkazib berish xizmati mavjudmi?",
    faq_4_a: "Ha, Toshkent shahri bo‘ylab kuryer orqali, O‘zbekistonning barcha viloyatlariga pochta orqali yetkazib beramiz.",
    follow_insta: "Instagramda kuzating →",
    contact_title: "Biz Bilan Bog‘laning",
    contact_desc: "Savollaringiz bormi? Dizaynerlarimiz sizga eng nafis taklifnomani tanlashda yordam berishadi.",
    news_title: "2027 Yangi Kolleksiya & Chegirmalar",
    news_desc: "Yangi shablonlar va maxsus takliflardan birinchi bo‘lib xabardor bo‘ling.",
    btn_subscribe: "Obuna bo‘lish",
    footer_desc: "Premium Wedding & Event Invitation Studio 2026–2027. Qog‘oz, akril, online, Telegram va Instagram taklifnomalar.",
    footer_nav: "Navigatsiya",
    footer_cats: "Kolleksiyalar",
    footer_contact: "Aloqa & Ish vaqti",
    cart_title: "Savatcha va Buyurtma Rasmiylashtirish",
    total_price: "Umumiy narx:",
    order_form_title: "Buyurtma ma'lumotlari",
    ord_name: "Ismingiz *",
    ord_phone: "Telefon raqamingiz *",
    ord_delivery: "Yetkazib berish manzili *",
    ord_note: "Qo‘shimcha izoh",
    btn_submit_order: "Buyurtmani tasdiqlash",
    tg_backend_note: "* Xavfsizlik uchun buyurtmalar server API orqali Telegram botga uzatiladi (Demo rejimda lokal saqlanadi).",
    fav_title: "Sevimli Taklifnomalar",
    orders_title: "Mening Buyurtmalarim",
    success_title: "Buyurtmangiz qabul qilindi!",
    btn_send_tg_direct: "Menejerga Telegramda yuborish",
    currency: "so‘m"
  },
  ru: {
    nav_home: "Главная",
    nav_all: "Пригласительные",
    nav_online: "Онлайн",
    nav_paper: "Бумажные",
    nav_telegram: "Telegram",
    nav_instagram: "Instagram",
    nav_create: "Создать дизайн",
    nav_about: "О нас",
    nav_contact: "Контакты",
    hero_title: "Каждая красивая история начинается с приглашения...",
    hero_title_2: "Роскошь прозрачного акрила и золотых печатей...",
    hero_title_3: "Гармония шелковых конвертов и белых цветов...",
    hero_subtitle: "Неповторимые пригласительные для вашего самого незабываемого дня. Your special moments deserve a beautiful invitation.",
    btn_view_collection: "Смотреть коллекцию",
    btn_create_own: "Создать свое приглашение",
    showcase_title: "Эксклюзивные коллекции (2026–2027)",
    catalog_title: "Коллекция из 30 уникальных пригласительных",
    catalog_desc: "Каждое приглашение создано вручную с использованием премиальных материалов.",
    search_placeholder: "Поиск по названию...",
    cat_all: "Все категории (30)",
    cat_paper: "A. Бумажные пригласительные (10)",
    cat_online: "B. Онлайн пригласительные (8)",
    cat_telegram: "C. Для Telegram (4)",
    cat_instagram: "D. Для Instagram (4)",
    cat_special: "E. Особые торжества (4)",
    tier_all: "Все уровни качества",
    sort_popular: "По популярности",
    sort_price_asc: "Цена: по возрастанию",
    sort_price_desc: "Цена: по убыванию",
    btn_details: "Подробнее",
    btn_order: "Заказать",
    studio_title: "СОЗДАЙТЕ СВОЕ ПРИГЛАШЕНИЕ",
    studio_desc: "Проектируйте приглашение мечты в реальном времени, скачивайте или оформляйте заказ.",
    st_tab_info: "1. Данные",
    st_tab_tpl: "2. 15 Шаблонов",
    st_tab_style: "3. Дизайн и Формат",
    lbl_bride: "Имя невесты",
    lbl_groom: "Имя жениха",
    lbl_date: "Дата свадьбы",
    lbl_time: "Время начала",
    lbl_venue: "Название ресторана",
    lbl_address: "Адрес торжества",
    lbl_parents: "Имена родителей",
    lbl_invite_text: "Текст приглашения",
    lbl_wish: "Дополнительное пожелание",
    lbl_phone: "Номер телефона",
    lbl_choose_tpl: "Выберите один из 15 эксклюзивных шаблонов:",
    lbl_format: "Формат приглашения",
    lbl_bg_color: "Цвет фона",
    lbl_text_color: "Цвет текста",
    lbl_font_size: "Размер шрифта",
    lbl_font_family: "Шрифт",
    lbl_align: "Выравнивание текста",
    lbl_frame: "Тип рамки",
    lbl_decor: "Цветы и декор",
    lbl_seal: "Печать и лента",
    lbl_envelope: "Вид конверта",
    btn_share_link: "Ссылка",
    link_demo_note: "* Примечание: Постоянные короткие ссылки сохраняются при подключении backend; сейчас генерируется ссылка с параметрами.",
    btn_add_custom_order: "Добавить созданное приглашение в заказ",
    why_title: "Почему именно VELORA INVITE?",
    feat_1_t: "Премиум материалы",
    feat_1_d: "Итальянская дизайнерская бумага, прозрачный акрил, натуральный шелк и сургучные печати.",
    feat_2_t: "Эксклюзивный дизайн 2026–2027",
    feat_2_d: "Современная каллиграфия, интерактивные сайты, анимации для Telegram и Instagram.",
    feat_3_t: "Быстрая доставка",
    feat_3_d: "Онлайн-приглашения за 24 часа, бумажные и акриловые коллекции по Узбекистану за 2–4 дня.",
    feat_4_t: "Индивидуальный подход",
    feat_4_d: "Бесплатная адаптация текста, шрифтов и оттенков под стиль вашей свадьбы.",
    step_1: "Выберите или создайте дизайн",
    step_2: "Введите данные",
    step_3: "Утвердите макет",
    step_4: "Получите готовый заказ",
    reviews_title: "Отзывы наших клиентов",
    reviews_demo_badge: "Демонстрационные отзывы (Demo)",
    about_title: "О нас",
    about_text: "Мы верим, что каждый важный день должен быть особенным и незабываемым. VELORA INVITE создает изысканные и современные пригласительные для ваших лучших моментов.",
    stat_couples: "Счастливых пар",
    stat_designs: "Эксклюзивных коллекций",
    stat_quality: "Премиум качество",
    faq_title: "Часто задаваемые вопросы (FAQ)",
    faq_1_q: "Сколько дней изготавливаются бумажные и акриловые пригласительные?",
    faq_1_a: "После утверждения макета изготовление занимает от 2 до 4 рабочих дней.",
    faq_2_q: "Как работают онлайн, Telegram и Instagram приглашения?",
    faq_2_a: "Вы получаете персональную ссылку, видео высокой четкости (MP4) и графические карточки.",
    faq_3_q: "Какой минимальный тираж?",
    faq_3_a: "Для бумажных и акриловых приглашений — от 20 штук. Онлайн и соцсети — 1 комплект.",
    faq_4_q: "Есть ли доставка?",
    faq_4_a: "Да, курьерская доставка по Ташкенту и отправка во все регионы Узбекистана.",
    follow_insta: "Подписаться в Instagram →",
    contact_title: "Свяжитесь с нами",
    contact_desc: "Есть вопросы? Наши дизайнеры помогут подобрать идеальный вариант.",
    news_title: "Новая коллекция 2027 и скидки",
    news_desc: "Узнавайте первыми о новых шаблонах и специальных предложениях.",
    btn_subscribe: "Подписаться",
    footer_desc: "Premium Wedding & Event Invitation Studio 2026–2027. Бумажные, акриловые, онлайн, Telegram и Instagram пригласительные.",
    footer_nav: "Навигация",
    footer_cats: "Коллекции",
    footer_contact: "Контакты и график",
    cart_title: "Корзина и оформление заказа",
    total_price: "Итоговая сумма:",
    order_form_title: "Данные для заказа",
    ord_name: "Ваше имя *",
    ord_phone: "Ваш телефон *",
    ord_delivery: "Адрес доставки *",
    ord_note: "Комментарий к заказу",
    btn_submit_order: "Подтвердить заказ",
    tg_backend_note: "* В целях безопасности отправка в Telegram-бот идет через серверный API (в демо-режиме сохраняется локально).",
    fav_title: "Избранные пригласительные",
    orders_title: "Мои заказы",
    success_title: "Ваш заказ принят!",
    btn_send_tg_direct: "Отправить менеджеру в Telegram",
    currency: "сум"
  },
  en: {
    nav_home: "Home",
    nav_all: "Invitations",
    nav_online: "Online",
    nav_paper: "Paper",
    nav_telegram: "Telegram",
    nav_instagram: "Instagram",
    nav_create: "Create Invitation",
    nav_about: "About Us",
    nav_contact: "Contact",
    hero_title: "Every beautiful story begins with an invitation...",
    hero_title_2: "Crystal-clear acrylic and gold wax luxury...",
    hero_title_3: "Silk envelopes paired with white florals...",
    hero_subtitle: "Bespoke invitations crafted for your most unforgettable day. Your special moments deserve a beautiful invitation.",
    btn_view_collection: "Explore Collection",
    btn_create_own: "Create Your Own Invitation",
    showcase_title: "Curated Collections (2026–2027)",
    catalog_title: "30 Bespoke Invitation Designs",
    catalog_desc: "Each invitation suite is thoughtfully crafted with fine materials and editorial typography.",
    search_placeholder: "Search invitation name...",
    cat_all: "All Categories (30)",
    cat_paper: "A. Paper Invitations (10)",
    cat_online: "B. Online Invitations (8)",
    cat_telegram: "C. Telegram Invitations (4)",
    cat_instagram: "D. Instagram Invitations (4)",
    cat_special: "E. Special Celebrations (4)",
    tier_all: "All Quality Tiers",
    sort_popular: "Most Popular",
    sort_price_asc: "Price: Low to High",
    sort_price_desc: "Price: High to Low",
    btn_details: "Details",
    btn_order: "Order",
    studio_title: "CREATE YOUR OWN INVITATION",
    studio_desc: "Design your dream invitation in real time, download in HD, or add directly to your order.",
    st_tab_info: "1. Event Details",
    st_tab_tpl: "2. 15 Templates",
    st_tab_style: "3. Style & Format",
    lbl_bride: "Bride's Name",
    lbl_groom: "Groom's Name",
    lbl_date: "Wedding Date",
    lbl_time: "Start Time",
    lbl_venue: "Venue / Restaurant",
    lbl_address: "Venue Address",
    lbl_parents: "Parents' Names",
    lbl_invite_text: "Invitation Wording",
    lbl_wish: "Additional Note / Wish",
    lbl_phone: "Phone Number",
    lbl_choose_tpl: "Choose from 15 Exclusive Design Templates:",
    lbl_format: "Invitation Format",
    lbl_bg_color: "Background Color",
    lbl_text_color: "Text Color",
    lbl_font_size: "Font Size",
    lbl_font_family: "Typography",
    lbl_align: "Text Alignment",
    lbl_frame: "Frame Style",
    lbl_decor: "Florals & Decor",
    lbl_seal: "Wax Seal & Ribbon",
    lbl_envelope: "Envelope Presentation",
    btn_share_link: "Share Link",
    link_demo_note: "* Note: Persistent short links require backend storage; a live parameterized share URL is generated now.",
    btn_add_custom_order: "Add Custom Invitation to Order",
    why_title: "Why VELORA INVITE?",
    feat_1_t: "Fine Archival Materials",
    feat_1_d: "Italian cotton papers, crystal acrylic, pure silk ribbons, and hand-poured gold wax seals.",
    feat_2_t: "2026–2027 Editorial Design",
    feat_2_d: "Modern calligraphy, interactive wedding websites, and custom Telegram & Instagram motion suites.",
    feat_3_t: "Fast Nationwide Delivery",
    feat_3_d: "Digital invitations delivered in 24 hours; paper & acrylic suites delivered across Uzbekistan in 2–4 days.",
    feat_4_t: "Personal Concierge",
    feat_4_d: "Complimentary wording, font, and palette customization tailored to your celebration.",
    step_1: "Choose or design your suite",
    step_2: "Personalize event details",
    step_3: "Approve digital proof",
    step_4: "Receive your invitations",
    reviews_title: "Client Love Notes",
    reviews_demo_badge: "Sample (Demo) Testimonials",
    about_title: "About Us",
    about_text: "We believe in making every milestone distinctive and unforgettable. VELORA INVITE crafts refined, unique, and modern invitations for your most cherished moments.",
    stat_couples: "Happy Couples",
    stat_designs: "Exclusive Suites",
    stat_quality: "Premium Craft",
    faq_title: "Frequently Asked Questions (FAQ)",
    faq_1_q: "How long does production take for paper and acrylic invitations?",
    faq_1_a: "Once your proof is approved, production takes 2 to 4 business days plus courier delivery.",
    faq_2_q: "How do Online, Telegram, and Instagram invitations work?",
    faq_2_a: "You receive a private shareable link, HD motion video (MP4), and high-resolution digital cards.",
    faq_3_q: "What is the minimum order quantity?",
    faq_3_a: "Paper and acrylic invitations start at 20 pieces. Digital & social media suites are ordered as 1 complete package.",
    faq_4_q: "Do you offer delivery?",
    faq_4_a: "Yes, same-day courier in Tashkent and tracked delivery across all regions of Uzbekistan.",
    follow_insta: "Follow on Instagram →",
    contact_title: "Get in Touch",
    contact_desc: "Have questions? Our studio stylists will help you curate the perfect invitation suite.",
    news_title: "2027 New Collection & Offers",
    news_desc: "Be the first to preview upcoming releases and studio privileges.",
    btn_subscribe: "Subscribe",
    footer_desc: "Premium Wedding & Event Invitation Studio 2026–2027. Paper, acrylic, online, Telegram & Instagram invitations.",
    footer_nav: "Navigation",
    footer_cats: "Collections",
    footer_contact: "Contact & Hours",
    cart_title: "Shopping Bag & Checkout",
    total_price: "Total Amount:",
    order_form_title: "Order Details",
    ord_name: "Your Name *",
    ord_phone: "Phone Number *",
    ord_delivery: "Delivery Address *",
    ord_note: "Additional Notes",
    btn_submit_order: "Confirm Order",
    tg_backend_note: "* For security, Telegram bot notifications route via backend API (saved locally in demo mode).",
    fav_title: "Saved Favorites",
    orders_title: "My Orders",
    success_title: "Your order has been received!",
    btn_send_tg_direct: "Send to Manager on Telegram",
    currency: "UZS"
  }
};

// 4. APPLICATION STATE (Synced with LocalStorage)
let state = {
  lang: localStorage.getItem("velora_lang") || "uz",
  theme: localStorage.getItem("velora_theme") || "light",
  cart: JSON.parse(localStorage.getItem("velora_cart") || "[]"),
  favorites: JSON.parse(localStorage.getItem("velora_favs") || "[]"),
  orders: JSON.parse(localStorage.getItem("velora_orders") || "[]"),
  activeCollection: "new2027",
  selectedTemplate: STUDIO_TEMPLATES[0]
};

// Helper: Format Price in UZS
function formatPrice(num) {
  const cur = I18N[state.lang].currency;
  return `${num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ${cur}`;
}

// Helper: Toast Notification
function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 3200);
}

// 5. INITIALIZATION
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    const pre = document.getElementById("preloader");
    if (pre) pre.classList.add("hidden");
  }, 450);

  applyTheme(state.theme);
  applyLanguage(state.lang);
  initHeroCarousel();
  renderShowcase();
  renderCatalog();
  initStudioEditor();
  updateBadges();
  initScrollReveal();
  bindGlobalEvents();
});

// 6. THEME (DARK / LIGHT MODE)
function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("velora_theme", theme);
  const icon = document.getElementById("themeIcon");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
}

// 7. LANGUAGE SWITCHER (FULL SITE TRANSLATION)
function applyLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("velora_lang", lang);
  document.documentElement.lang = lang;

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  const dict = I18N[lang];
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.placeholder = dict[key];
  });

  renderShowcase();
  renderCatalog();
  renderCart();
  renderFavorites();
  renderOrders();
}

// 8. HERO CAROUSEL
function initHeroCarousel() {
  const slides = document.querySelectorAll(".hero-slide");
  const dotsWrap = document.getElementById("heroDots");
  if (!slides.length || !dotsWrap) return;

  dotsWrap.innerHTML = "";
  let current = 0;

  slides.forEach((_, idx) => {
    const dot = document.createElement("span");
    dot.className = `hero-dot ${idx === 0 ? "active" : ""}`;
    dot.addEventListener("click", () => goTo(idx));
    dotsWrap.appendChild(dot);
  });

  const dots = dotsWrap.querySelectorAll(".hero-dot");

  function goTo(index) {
    slides[current].classList.remove("active");
    dots[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    dots[current].classList.add("active");
  }

  document.getElementById("heroPrev")?.addEventListener("click", () => goTo(current - 1));
  document.getElementById("heroNext")?.addEventListener("click", () => goTo(current + 1));

  setInterval(() => goTo(current + 1), 6000);
}

// 9. SHOWCASE CURATED CAROUSEL
function renderShowcase() {
  const track = document.getElementById("showcaseTrack");
  if (!track) return;
  const filtered = PRODUCTS.filter(p => p.collections.includes(state.activeCollection));
  track.innerHTML = filtered.map(p => createProductCardHTML(p)).join("");
}

// 10. 30 PRODUCTS CATALOG (SEARCH, FILTER, SORT)
function renderCatalog() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;

  const query = (document.getElementById("searchInput")?.value || "").trim().toLowerCase();
  const cat = document.getElementById("categoryFilter")?.value || "all";
  const tier = document.getElementById("tierFilter")?.value || "all";
  const sort = document.getElementById("sortSelect")?.value || "popular";

  let list = PRODUCTS.filter(p => {
    const matchesQuery =
      p.name[state.lang].toLowerCase().includes(query) ||
      p.desc[state.lang].toLowerCase().includes(query);
    const matchesCat = cat === "all" || p.category === cat;
    const matchesTier = tier === "all" || p.tier === tier;
    return matchesQuery && matchesCat && matchesTier;
  });

  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => b.popular - a.popular);

  grid.innerHTML = list.map(p => createProductCardHTML(p)).join("");
}

function createProductCardHTML(p) {
  const isFav = state.favorites.includes(p.id);
  const dict = I18N[state.lang];
  return `
    <article class="product-card">
      <div class="product-img-wrap">
        <img src="${p.img}" alt="${p.name[state.lang]}" loading="lazy" />
        <span class="tier-badge">${p.tier}</span>
        <button class="fav-toggle-btn ${isFav ? "active" : ""}" onclick="toggleFavorite(${p.id})" aria-label="Favorite">
          <i class="${isFav ? "fa-solid" : "fa-regular"} fa-heart"></i>
        </button>
      </div>
      <div class="product-body">
        <span class="product-cat">${p.category.toUpperCase()}</span>
        <h3 class="product-title">${p.name[state.lang]}</h3>
        <p class="product-desc">${p.desc[state.lang]}</p>
        <div class="product-price">${formatPrice(p.price)}</div>
        <div class="product-actions">
          <button class="btn btn-outline btn-sm" onclick="openProductModal(${p.id})">${dict.btn_details}</button>
          <button class="btn btn-primary btn-sm" onclick="quickAddToCart(${p.id})">${dict.btn_order}</button>
        </div>
      </div>
    </article>
  `;
}

// 11. PRODUCT DETAIL MODAL
window.openProductModal = function (id) {
  const p = PRODUCTS.find(item => item.id === id);
  if (!p) return;
  const minQty = p.category === "paper" || p.category === "special" ? 20 : 1;

  const body = document.getElementById("productModalBody");
  body.innerHTML = `
    <div>
      <img src="${p.img}" alt="${p.name[state.lang]}" />
    </div>
    <div>
      <span class="tier-badge" style="position:static;display:inline-block;margin-bottom:8px;">${p.tier}</span>
      <h2 class="modal-title" style="margin-bottom:8px;">${p.name[state.lang]}</h2>
      <div class="product-price" style="font-size:1.3rem;">${formatPrice(p.price)}</div>
      <p style="color:var(--text-secondary);font-size:0.95rem;">${p.desc[state.lang]}</p>
      <ul class="spec-list">
        <li><strong>Material:</strong> ${p.specs.material}</li>
        <li><strong>O‘lchami:</strong> ${p.specs.size}</li>
        <li><strong>Bezaklar:</strong> ${p.specs.extras}</li>
      </ul>

      <div class="form-row">
        <div class="form-group">
          <label>Rang tanlash</label>
          <select id="mdColor">
            <option value="Ivory & Gold">Ivory &amp; Gold</option>
            <option value="Champagne">Champagne</option>
            <option value="Dusty Rose">Dusty Rose</option>
            <option value="Pearl White">Pearl White</option>
            <option value="Pastel Blue">Pastel Blue</option>
          </select>
        </div>
        <div class="form-group">
          <label>Miqdor (min: ${minQty})</label>
          <input type="number" id="mdQty" value="${minQty}" min="${minQty}" />
        </div>
      </div>

      <div class="form-row">
        <div class="form-group">
          <label>Kelin &amp; Kuyov ismlari</label>
          <input type="text" id="mdNames" placeholder="Madina & Javohir" />
        </div>
        <div class="form-group">
          <label>To‘y sanasi</label>
          <input type="date" id="mdDate" />
        </div>
      </div>

      <div class="form-group">
        <label>Qo‘shimcha bezaklar</label>
        <select id="mdExtra">
          <option value="Standart to'plam">Standart to‘plam (Kiritilgan)</option>
          <option value="Oltin mum muhr">Qo‘lda quyilgan oltin mum muhr</option>
          <option value="Tabiiy ipak lenta">Tabiiy ipak lenta</option>
        </select>
      </div>

      <button class="btn btn-primary btn-full" onclick="addConfiguredProduct(${p.id})">
        <i class="fa-solid fa-bag-shopping"></i> Savatchaga qo‘shish
      </button>
    </div>
  `;

  openModal("productModal");
};

window.addConfiguredProduct = function (id) {
  const p = PRODUCTS.find(item => item.id === id);
  const qty = Math.max(1, parseInt(document.getElementById("mdQty").value, 10) || 1);
  const color = document.getElementById("mdColor").value;
  const names = document.getElementById("mdNames").value;
  const date = document.getElementById("mdDate").value;
  const extra = document.getElementById("mdExtra").value;

  addToCart({
    id: `${p.id}-${color}-${extra}`,
    productId: p.id,
    name: p.name[state.lang],
    price: p.price,
    qty,
    img: p.img,
    meta: `${color} | ${extra}${names ? " | " + names : ""}${date ? " | " + date : ""}`
  });
  closeModal("productModal");
};

window.quickAddToCart = function (id) {
  const p = PRODUCTS.find(item => item.id === id);
  const minQty = p.category === "paper" || p.category === "special" ? 20 : 1;
  addToCart({
    id: `${p.id}-default`,
    productId: p.id,
    name: p.name[state.lang],
    price: p.price,
    qty: minQty,
    img: p.img,
    meta: `${p.tier} • ${minQty} dona`
  });
};

// 12. CART, FAVORITES & ORDERS MANAGEMENT
function addToCart(item) {
  const existing = state.cart.find(c => c.id === item.id);
  if (existing) {
    existing.qty += item.qty;
  } else {
    state.cart.push(item);
  }
  saveCart();
  showToast(`✓ "${item.name}" savatchaga qo‘shildi`);
}

function saveCart() {
  localStorage.setItem("velora_cart", JSON.stringify(state.cart));
  updateBadges();
  renderCart();
}

window.toggleFavorite = function (id) {
  const idx = state.favorites.indexOf(id);
  if (idx > -1) {
    state.favorites.splice(idx, 1);
    showToast("Sevimlilardan olib tashlandi");
  } else {
    state.favorites.push(id);
    showToast("♥ Sevimlilarga saqlandi");
  }
  localStorage.setItem("velora_favs", JSON.stringify(state.favorites));
  updateBadges();
  renderCatalog();
  renderShowcase();
  renderFavorites();
};

function updateBadges() {
  const cEl = document.getElementById("cartCount");
  const fEl = document.getElementById("favCount");
  const oEl = document.getElementById("ordersCount");
  if (cEl) cEl.textContent = state.cart.reduce((sum, i) => sum + i.qty, 0);
  if (fEl) fEl.textContent = state.favorites.length;
  if (oEl) oEl.textContent = state.orders.length;
}

function renderCart() {
  const container = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotalPrice");
  if (!container || !totalEl) return;

  if (state.cart.length === 0) {
    container.innerHTML = `<p style="color:var(--text-muted);padding:20px 0;">Savatchangiz hozircha bo‘sh.</p>`;
    totalEl.textContent = formatPrice(0);
    return;
  }

  let total = 0;
  container.innerHTML = state.cart.map((item, idx) => {
    const sub = item.price * item.qty;
    total += sub;
    return `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <strong>${item.name}</strong>
          <div style="font-size:0.78rem;color:var(--text-muted);">${item.meta || ""}</div>
          <div style="color:var(--accent-gold);font-weight:600;">${formatPrice(sub)}</div>
        </div>
        <div class="qty-ctrl">
          <button onclick="changeCartQty(${idx}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="changeCartQty(${idx}, 1)">+</button>
          <button onclick="removeCartItem(${idx})" style="color:#d94e67;"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    `;
  }).join("");

  totalEl.textContent = formatPrice(total);
}

window.changeCartQty = function (idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart[idx].splice ? state.cart.splice(idx, 1) : null;
  saveCart();
};

window.removeCartItem = function (idx) {
  state.cart.splice(idx, 1);
  saveCart();
};

function renderFavorites() {
  const box = document.getElementById("favItemsContainer");
  if (!box) return;
  if (state.favorites.length === 0) {
    box.innerHTML = `<p style="color:var(--text-muted);">Sevimlilar ro‘yxati bo‘sh.</p>`;
    return;
  }

  const items = PRODUCTS.filter(p => state.favorites.includes(p.id));
  box.innerHTML = items.map(p => `
    <div class="fav-item">
      <div style="display:flex;align-items:center;gap:12px;">
        <img src="${p.img}" alt="${p.name[state.lang]}" style="width:54px;height:54px;border-radius:10px;object-fit:cover;" />
        <div>
          <strong>${p.name[state.lang]}</strong>
          <div style="color:var(--accent-gold);font-size:0.88rem;">${formatPrice(p.price)}</div>
        </div>
      </div>
      <div style="display:flex;gap:8px;">
        <button class="btn btn-primary btn-sm" onclick="quickAddToCart(${p.id});closeModal('favModal');">Buyurtma</button>
        <button class="btn btn-outline btn-sm" onclick="toggleFavorite(${p.id})"><i class="fa-solid fa-trash"></i></button>
      </div>
    </div>
  `).join("");
}

function renderOrders() {
  const box = document.getElementById("ordersListContainer");
  if (!box) return;
  if (state.orders.length === 0) {
    box.innerHTML = `<p style="color:var(--text-muted);">Sizda hali buyurtmalar mavjud emas.</p>`;
    return;
  }

  box.innerHTML = state.orders.map(ord => `
    <div class="order-history-item">
      <div>
        <strong>Buyurtma #${ord.id}</strong> — <span style="color:var(--accent-gold);">${ord.date}</span>
        <div style="font-size:0.85rem;color:var(--text-secondary);">Mijoz: ${ord.customer} (${ord.phone}) • Juftlik: ${ord.couple}</div>
        <div style="font-size:0.82rem;color:var(--text-muted);">Jami: ${formatPrice(ord.total)}</div>
      </div>
      <span class="tier-badge" style="position:static;">${ord.status}</span>
    </div>
  `).join("");
}

// 13. CREATE YOUR OWN INVITATION STUDIO (15 TEMPLATES + REAL-TIME PREVIEW)
function initStudioEditor() {
  const tplGrid = document.getElementById("templateGrid");
  if (!tplGrid) return;

  tplGrid.innerHTML = STUDIO_TEMPLATES.map((t, idx) => `
    <div class="tpl-card ${idx === 0 ? "active" : ""}" data-tpl-id="${t.id}">
      <img src="${t.img}" alt="${t.name}" />
      <span>${t.name}</span>
    </div>
  `).join("");

  tplGrid.querySelectorAll(".tpl-card").forEach(card => {
    card.addEventListener("click", () => {
      tplGrid.querySelectorAll(".tpl-card").forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      const tpl = STUDIO_TEMPLATES.find(item => item.id === card.dataset.tplId);
      if (tpl) {
        state.selectedTemplate = tpl;
        document.getElementById("invBgColor").value = tpl.bg.startsWith("#") ? tpl.bg : "#FAF6F0";
        document.getElementById("invTextColor").value = tpl.text;
        document.getElementById("invFrame").value = tpl.frame;
        document.getElementById("invDecor").value = tpl.decor;
        document.getElementById("invSeal").value = tpl.seal;
        document.getElementById("invEnvelope").value = tpl.env;
        updateLivePreview();
      }
    });
  });

  // Studio sub-tabs
  document.querySelectorAll(".s-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".s-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".s-panel").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(tab.dataset.stab)?.classList.add("active");
    });
  });

  // Listen to all inputs for instant real-time preview
  const watchIds = [
    "invBride", "invGroom", "invDate", "invTime", "invVenue",
    "invAddress", "invParents", "invText", "invWish", "invPhone",
    "invFormat", "invBgColor", "invTextColor", "invFontSize",
    "invFontFamily", "invAlign", "invFrame", "invDecor", "invSeal", "invEnvelope"
  ];
  watchIds.forEach(id => {
    document.getElementById(id)?.addEventListener("input", updateLivePreview);
    document.getElementById(id)?.addEventListener("change", updateLivePreview);
  });

  // Format selector buttons
  document.querySelectorAll("[data-studio-format]").forEach(link => {
    link.addEventListener("click", () => {
      const fmt = link.dataset.studioFormat;
      const sel = document.getElementById("invFormat");
      if (sel) {
        sel.value = fmt;
        updateLivePreview();
      }
    });
  });

  // Story 9:16 toggle button
  document.getElementById("storyModeBtn")?.addEventListener("click", () => {
    const canvas = document.getElementById("invitationCanvas");
    canvas.classList.toggle("story-aspect");
    const sel = document.getElementById("invFormat");
    if (canvas.classList.contains("story-aspect")) {
      sel.value = "Instagram Story";
      updateLivePreview();
      showToast("Instagram Story (9:16) formati faollashtirildi");
    } else {
      showToast("Klassik taklifnoma o‘lchamiga qaytarildi");
    }
  });

  // Export PNG, JPG, PDF
  document.getElementById("exportPngBtn")?.addEventListener("click", () => exportInvitation("png"));
  document.getElementById("exportJpgBtn")?.addEventListener("click", () => exportInvitation("jpeg"));
  document.getElementById("exportPdfBtn")?.addEventListener("click", () => exportInvitation("pdf"));

  // Share buttons
  document.getElementById("shareTgBtn")?.addEventListener("click", () => shareInvitation("tg"));
  document.getElementById("shareWaBtn")?.addEventListener("click", () => shareInvitation("wa"));
  document.getElementById("copyLinkBtn")?.addEventListener("click", () => shareInvitation("copy"));

  // Add custom invitation to cart
  document.getElementById("addCustomToCartBtn")?.addEventListener("click", () => {
    const bride = document.getElementById("invBride").value || "Kelin";
    const groom = document.getElementById("invGroom").value || "Kuyov";
    const fmt = document.getElementById("invFormat").value;
    const date = document.getElementById("invDate").value || "2027-06-20";
    const venue = document.getElementById("invVenue").value || "Wedding Palace";

    const priceMap = {
      "Oddiy qog‘oz taklifnoma": 45000,
      "Premium qog‘oz taklifnoma": 140000,
      "Akril taklifnoma": 260000,
      "Online taklifnoma": 150000,
      "Telegram taklifnomasi": 75000,
      "Instagram Story taklifnomasi": 65000
    };
    const unitPrice = priceMap[fmt] || 120000;
    const isPhysical = fmt.includes("qog‘oz") || fmt.includes("Akril");

    addToCart({
      id: `custom-${Date.now()}`,
      productId: 999,
      name: `Custom: ${bride} & ${groom} (${fmt})`,
      price: unitPrice,
      qty: isPhysical ? 20 : 1,
      img: state.selectedTemplate.img,
      meta: `Shablon: ${state.selectedTemplate.name} | Sana: ${date} | Joy: ${venue}`
    });
    openModal("cartModal");
  });

  updateLivePreview();
}

function updateLivePreview() {
  const bride = document.getElementById("invBride")?.value || "MADINA";
  const groom = document.getElementById("invGroom")?.value || "JAVOHIR";
  const rawDate = document.getElementById("invDate")?.value || "2027-06-20";
  const time = document.getElementById("invTime")?.value || "18:00";
  const venue = document.getElementById("invVenue")?.value || "Zarafshon Wedding Palace";
  const address = document.getElementById("invAddress")?.value || "Toshkent sh., markaziy ko‘cha";
  const parents = document.getElementById("invParents")?.value || "";
  const text = document.getElementById("invText")?.value || "Sizni hayotimizning eng go‘zal kuniga taklif qilamiz.";
  const wish = document.getElementById("invWish")?.value || "Siz bilan bu baxtli kunni baham ko‘rishdan mamnun bo‘lamiz.";
  const phone = document.getElementById("invPhone")?.value || "";

  const fmt = document.getElementById("invFormat")?.value || "Premium qog‘oz taklifnoma";
  const bg = document.getElementById("invBgColor")?.value || "#FAF6F0";
  const color = document.getElementById("invTextColor")?.value || "#2C221E";
  const fontSize = document.getElementById("invFontSize")?.value || "16";
  const fontFamily = document.getElementById("invFontFamily")?.value || "'Cormorant Garamond', serif";
  const align = document.getElementById("invAlign")?.value || "center";
  const frame = document.getElementById("invFrame")?.value || "double-gold";
  const decor = document.getElementById("invDecor")?.value || "floral-corners";
  const seal = document.getElementById("invSeal")?.value || "gold-wax";
  const env = document.getElementById("invEnvelope")?.value || "champagne";

  // Format date nicely
  let formattedDate = rawDate;
  if (rawDate.includes("-")) {
    const months = {
      uz: ["YANVAR", "FEVRAL", "MART", "APREL", "MAY", "IYUN", "IYUL", "AVGUST", "SENTABR", "OKTABR", "NOYABR", "DEKABR"],
      ru: ["ЯНВАРЯ", "ФЕВРАЛЯ", "МАРТА", "АПРЕЛЯ", "МАЯ", "ИЮНЯ", "ИЮЛЯ", "АВГУСТА", "СЕНТЯБРЯ", "ОКТЯБРЯ", "НОЯБРЯ", "ДЕКАБРЯ"],
      en: ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"]
    };
    const [y, m, d] = rawDate.split("-");
    const mIdx = parseInt(m, 10) - 1;
    if (mIdx >= 0 && mIdx < 12) {
      formattedDate = `${parseInt(d, 10)} ${months[state.lang][mIdx]} ${y}`;
    }
  }

  document.getElementById("prevCouple").innerHTML = `${bride.toUpperCase()} <span class="amp">&amp;</span> ${groom.toUpperCase()}`;
  document.getElementById("prevDate").textContent = formattedDate;
  document.getElementById("prevTime").textContent = `${state.lang === "en" ? "Time" : state.lang === "ru" ? "Время" : "Soat"}: ${time}`;
  document.getElementById("prevVenue").textContent = venue;
  document.getElementById("prevAddress").textContent = address;
  document.getElementById("prevText").textContent = text;
  document.getElementById("prevWish").textContent = wish;
  document.getElementById("prevParents").textContent = parents;
  document.getElementById("prevPhone").textContent = phone ? `RSVP / Tel: ${phone}` : "";
  document.getElementById("activeFormatBadge").textContent = fmt;

  const decorMap = {
    "floral-corners": "❀ ❁ ❀",
    "botanical-top": "🌿 ✦ 🌿",
    "sparkles": "✦ ✧ ✦",
    "none": ""
  };
  document.getElementById("prevDecorTop").textContent = decorMap[decor] || "";
  document.getElementById("prevDecorBottom").textContent = decorMap[decor] || "";

  const canvas = document.getElementById("invitationCanvas");
  canvas.style.backgroundColor = bg;
  canvas.style.color = color;
  canvas.style.fontSize = `${fontSize}px`;
  canvas.style.textAlign = align;

  const coupleEl = document.getElementById("prevCouple");
  coupleEl.style.fontFamily = fontFamily;

  canvas.className = "invitation-canvas";
  if (fmt === "Instagram Story") canvas.classList.add("story-aspect");
  if (frame !== "none") canvas.classList.add(`frame-${frame}`);

  const bgImgEl = document.getElementById("canvasBgImg");
  if (bgImgEl) {
    bgImgEl.style.backgroundImage = `url('${state.selectedTemplate.img}')`;
  }

  const sealEl = document.getElementById("prevSeal");
  sealEl.className = `canvas-seal seal-${seal}`;
  const bInitial = (bride.trim()[0] || "V").toUpperCase();
  const gInitial = (groom.trim()[0] || "I").toUpperCase();
  sealEl.textContent = seal === "silk-ribbon" ? "" : `${bInitial}&${gInitial}`;

  const stageEl = document.getElementById("envelopeStage");
  stageEl.className = `envelope-stage env-${env}`;
}

// Render Invitation to High-Res HTML5 Canvas for PNG / JPG / PDF Export
function buildExportCanvas() {
  const bride = (document.getElementById("invBride")?.value || "MADINA").toUpperCase();
  const groom = (document.getElementById("invGroom")?.value || "JAVOHIR").toUpperCase();
  const dateText = document.getElementById("prevDate")?.textContent || "20 IYUN 2027";
  const timeText = document.getElementById("prevTime")?.textContent || "Soat: 18:00";
  const venue = document.getElementById("invVenue")?.value || "Zarafshon Wedding Palace";
  const address = document.getElementById("invAddress")?.value || "";
  const parents = document.getElementById("invParents")?.value || "";
  const text = document.getElementById("invText")?.value || "Sizni hayotimizning eng go‘zal kuniga taklif qilamiz.";
  const wish = document.getElementById("invWish")?.value || "";
  const bg = document.getElementById("invBgColor")?.value || "#FAF6F0";
  const color = document.getElementById("invTextColor")?.value || "#2C221E";
  const isStory = document.getElementById("invFormat")?.value === "Instagram Story";

  const width = isStory ? 1080 : 1200;
  const height = isStory ? 1920 : 1600;
  const cvs = document.createElement("canvas");
  cvs.width = width;
  cvs.height = height;
  const ctx = cvs.getContext("2d");

  // Background
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);

  // Soft decorative border
  ctx.strokeStyle = "#C5A059";
  ctx.lineWidth = 5;
  ctx.strokeRect(56, 56, width - 112, height - 112);

  ctx.lineWidth = 2;
  ctx.strokeRect(72, 72, width - 144, height - 144);

  ctx.fillStyle = color;
  ctx.textAlign = "center";

  let y = isStory ? 340 : 280;

  ctx.fillStyle = "#C5A059";
  ctx.font = "italic 34px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText("VELORA INVITE STUDIO", width / 2, y);
  y += 85;

  if (parents) {
    ctx.fillStyle = color;
    ctx.font = "28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(parents, width / 2, y);
    y += 65;
  }

  ctx.fillStyle = color;
  ctx.font = "italic 34px 'Cormorant Garamond', Georgia, serif";
  wrapCanvasText(ctx, text, width / 2, y, width - 220, 48);
  y += 160;

  ctx.fillStyle = color;
  ctx.font = "bold 76px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText(`${bride}  &  ${groom}`, width / 2, y);
  y += 95;

  ctx.fillStyle = "#C5A059";
  ctx.fillRect(width / 2 - 90, y - 24, 180, 3);
  y += 45;

  ctx.fillStyle = color;
  ctx.font = "bold 36px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(dateText, width / 2, y);
  y += 52;
  ctx.font = "30px 'Plus Jakarta Sans', sans-serif";
  ctx.fillText(timeText, width / 2, y);
  y += 80;

  ctx.font = "bold 40px 'Cormorant Garamond', Georgia, serif";
  ctx.fillText(venue, width / 2, y);
  y += 46;
  if (address) {
    ctx.font = "28px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText(address, width / 2, y);
    y += 70;
  }

  if (wish) {
    ctx.font = "italic 30px 'Cormorant Garamond', Georgia, serif";
    wrapCanvasText(ctx, wish, width / 2, y, width - 240, 44);
  }

  return cvs;
}

function wrapCanvasText(ctx, str, x, y, maxWidth, lineHeight) {
  const words = str.split(" ");
  let line = "";
  let curY = y;
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, curY);
      line = words[n] + " ";
      curY += lineHeight;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), x, curY);
}

function exportInvitation(type) {
  const cvs = buildExportCanvas();
  const bride = (document.getElementById("invBride")?.value || "Velora").replace(/\s+/g, "_");
  const groom = (document.getElementById("invGroom")?.value || "Invite").replace(/\s+/g, "_");
  const filename = `${bride}_${groom}_VeloraInvite`;

  if (type === "png" || type === "jpeg") {
    const mime = type === "png" ? "image/png" : "image/jpeg";
    const ext = type === "png" ? "png" : "jpg";
    const link = document.createElement("a");
    link.download = `${filename}.${ext}`;
    link.href = cvs.toDataURL(mime, 0.95);
    link.click();
    showToast(`✓ Taklifnoma ${ext.toUpperCase()} formatida yuklab olindi!`);
  } else if (type === "pdf") {
    // Generate clean printable PDF via browser print window with high-res image
    const dataUrl = cvs.toDataURL("image/png");
    const win = window.open("", "_blank");
    if (win) {
      win.document.write(`
        <html><head><title>${filename}</title>
        <style>body{margin:0;display:flex;justify-content:center;align-items:center;min-height:100vh;background:#FAF6F0;}
        img{max-width:100%;max-height:100vh;box-shadow:0 10px 40px rgba(0,0,0,0.15);}
        @media print{body{background:#fff;}img{box-shadow:none;max-height:100%;}}</style></head>
        <body><img src="${dataUrl}" onload="window.print();" /></body></html>
      `);
      win.document.close();
      showToast("✓ PDF saqlash / chop etish oynasi ochildi");
    }
  }
}

function shareInvitation(channel) {
  const bride = document.getElementById("invBride")?.value || "Kelin";
  const groom = document.getElementById("invGroom")?.value || "Kuyov";
  const date = document.getElementById("invDate")?.value || "2027-06-20";
  const venue = document.getElementById("invVenue")?.value || "Wedding Palace";

  const params = new URLSearchParams({
    bride,
    groom,
    date,
    venue,
    tpl: state.selectedTemplate.id
  });
  const shareUrl = `${window.location.origin}${window.location.pathname}?${params.toString()}#studio`;
  const shareText = `✨ ${bride} & ${groom} — To‘y taklifnomasi (${date}, ${venue}). VELORA INVITE: ${shareUrl}`;

  if (channel === "tg") {
    window.open(`https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
  } else if (channel === "wa") {
    window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, "_blank", "noopener");
  } else if (channel === "copy") {
    navigator.clipboard?.writeText(shareUrl).then(() => {
      showToast("✓ Taklifnoma havolasi nusxalandi!");
    }).catch(() => {
      prompt("Havolani nusxalang:", shareUrl);
    });
  }
}

// 14. CHECKOUT & ORDER SUBMISSION
function initCheckout() {
  const form = document.getElementById("checkoutForm");
  if (!form) return;

  form.addEventListener("submit", e => {
    e.preventDefault();
    if (state.cart.length === 0) {
      showToast("Avval savatchaga kamida bitta taklifnoma qo‘shing!");
      return;
    }

    const total = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const order = {
      id: Math.floor(100000 + Math.random() * 900000),
      date: new Date().toLocaleDateString("uz-UZ"),
      customer: document.getElementById("ordName").value.trim(),
      phone: document.getElementById("ordPhone").value.trim(),
      couple: `${document.getElementById("ordBride").value.trim()} & ${document.getElementById("ordGroom").value.trim()}`,
      weddingDate: document.getElementById("ordDate").value,
      venue: document.getElementById("ordVenue").value.trim(),
      delivery: document.getElementById("ordDelivery").value.trim(),
      note: document.getElementById("ordNote").value.trim(),
      items: state.cart.map(i => `${i.name} (${i.qty}x)`).join(", "),
      total,
      status: "Qabul qilindi (Demo)"
    };

    state.orders.unshift(order);
    localStorage.setItem("velora_orders", JSON.stringify(state.orders));

    state.cart = [];
    saveCart();
    renderOrders();
    form.reset();
    closeModal("cartModal");

    const tgMessage =
      `💍 *YANGI BUYURTMA — VELORA INVITE (#${order.id})*\n` +
      `👤 Mijoz: ${order.customer}\n📞 Tel: ${order.phone}\n` +
      `💑 Juftlik: ${order.couple}\n📅 To‘y sanasi: ${order.weddingDate}\n` +
      `🏛 Joy: ${order.venue}\n🚚 Yetkazish: ${order.delivery}\n` +
      `🛍 Mahsulotlar: ${order.items}\n💰 Jami: ${formatPrice(order.total)}`;

    document.getElementById("successDetails").innerHTML =
      `Buyurtma raqami: <strong>#${order.id}</strong><br/>Jami summa: <strong>${formatPrice(order.total)}</strong>`;
    document.getElementById("sendOrderTgLink").href =
      `https://t.me/velorainvite_studio?text=${encodeURIComponent(tgMessage)}`;

    openModal("successModal");
    showToast("✓ Buyurtmangiz muvaffaqiyatli rasmiylashtirildi!");
  });
}

// 15. MODALS, SCROLL REVEAL & GLOBAL EVENT LISTENERS
window.openModal = function (id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.add("open");
    el.setAttribute("aria-hidden", "false");
  }
};

window.closeModal = function (id) {
  const el = document.getElementById(id);
  if (el) {
    el.classList.remove("open");
    el.setAttribute("aria-hidden", "true");
  }
};

function initScrollReveal() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
}

function bindGlobalEvents() {
  initCheckout();

  // Language buttons
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  // Theme toggle
  document.getElementById("themeToggle")?.addEventListener("click", () => {
    applyTheme(state.theme === "light" ? "dark" : "light");
  });

  // Mobile Hamburger menu
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks = document.getElementById("navLinks");
  hamburger?.addEventListener("click", () => {
    navLinks?.classList.toggle("open");
  });
  navLinks?.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });

  // Navbar category filter shortcuts
  document.querySelectorAll("[data-filter-link]").forEach(link => {
    link.addEventListener("click", () => {
      const cat = link.dataset.filterLink;
      const sel = document.getElementById("categoryFilter");
      if (sel) {
        sel.value = cat;
        renderCatalog();
      }
    });
  });

  // Showcase tabs & arrows
  document.querySelectorAll(".tab-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".tab-pill").forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      state.activeCollection = pill.dataset.collection;
      renderShowcase();
    });
  });

  const track = document.getElementById("showcaseTrack");
  document.getElementById("showcasePrev")?.addEventListener("click", () => {
    track?.scrollBy({ left: -340, behavior: "smooth" });
  });
  document.getElementById("showcaseNext")?.addEventListener("click", () => {
    track?.scrollBy({ left: 340, behavior: "smooth" });
  });

  // Catalog search, filter, sort
  document.getElementById("searchInput")?.addEventListener("input", renderCatalog);
  document.getElementById("categoryFilter")?.addEventListener("change", renderCatalog);
  document.getElementById("tierFilter")?.addEventListener("change", renderCatalog);
  document.getElementById("sortSelect")?.addEventListener("change", renderCatalog);

  // Header modal triggers
  document.getElementById("openCartBtn")?.addEventListener("click", () => {
    renderCart();
    openModal("cartModal");
  });
  document.getElementById("openFavBtn")?.addEventListener("click", () => {
    renderFavorites();
    openModal("favModal");
  });
  document.getElementById("openOrdersBtn")?.addEventListener("click", () => {
    renderOrders();
    openModal("ordersModal");
  });

  // Close modal buttons & backdrop
  document.querySelectorAll("[data-close-modal]").forEach(el => {
    el.addEventListener("click", () => closeModal(el.dataset.closeModal));
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal.open").forEach(m => closeModal(m.id));
    }
  });

  // FAQ accordion
  document.querySelectorAll(".faq-q").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      item.classList.toggle("open");
      const icon = btn.querySelector("i");
      if (icon) {
        icon.className = item.classList.contains("open") ? "fa-solid fa-minus" : "fa-solid fa-plus";
      }
    });
  });

  // Newsletter form
  document.getElementById("newsletterForm")?.addEventListener("submit", e => {
    e.preventDefault();
    showToast("✓ 2027 yangiliklariga muvaffaqiyatli obuna bo‘ldingiz!");
    e.target.reset();
  });
}