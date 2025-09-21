// Mock data for TikTok clone
export const mockVideos = [
  {
    id: 1,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    user: {
      id: 1,
      username: "dancequeen",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b6c5?w=150&h=150&fit=crop&crop=face",
      verified: true,
      followers: 125000,
      hasShop: true
    },
    description: "Dancing to the beat! 💃 This new choreography is fire 🔥 #dance #trending #fyp #viral #choreography #music",
    music: {
      id: 1,
      title: "Trending Dance Beat",
      artist: "DJ MixMaster",
      duration: 30
    },
    likes: 15420,
    comments: 892,
    shares: 234,
    views: 89500,
    timestamp: "2024-01-15T10:30:00Z"
  },
  {
    id: 2,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    user: {
      id: 2,
      username: "foodielove",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      verified: false,
      followers: 45600,
      hasShop: true
    },
    description: "Easy 5-minute breakfast recipe! Perfect for busy mornings ☀️ Try this and thank me later 😋 #food #recipe #breakfast #cooking #easy",
    music: {
      id: 2,
      title: "Chill Cooking Vibes",
      artist: "Kitchen Beats",
      duration: 45
    },
    likes: 8930,
    comments: 456,
    shares: 189,
    views: 34200,
    timestamp: "2024-01-15T09:15:00Z"
  },
  {
    id: 3,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    user: {
      id: 3,
      username: "petlover",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      verified: true,
      followers: 290000,
      hasShop: false
    },
    description: "My cat's reaction when I come home from work 😂 He missed me so much! #cats #pets #funny #cute #animals #love",
    music: {
      id: 3,
      title: "Cute Pet Melody",
      artist: "Animal Sounds",
      duration: 25
    },
    likes: 25680,
    comments: 1234,
    shares: 567,
    views: 156000,
    timestamp: "2024-01-15T08:45:00Z"
  },
  {
    id: 4,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    user: {
      id: 4,
      username: "travelnomad",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      verified: true,
      followers: 780000,
      hasShop: true
    },
    description: "Sunset in Bali hits different 🌅 This place is absolutely magical! Who wants to visit? #travel #bali #sunset #nature #wanderlust #paradise",
    music: {
      id: 4,
      title: "Tropical Sunset",
      artist: "Island Vibes",
      duration: 60
    },
    likes: 45320,
    comments: 2156,
    shares: 890,
    views: 245000,
    timestamp: "2024-01-15T07:30:00Z"
  },
  {
    id: 5,
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    user: {
      id: 5,
      username: "techguru",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      verified: true,
      followers: 567000,
      hasShop: true
    },
    description: "Mind-blowing tech hack! This will change how you use your phone 📱 Save this for later! #tech #lifehack #phone #productivity #tips",
    music: {
      id: 5,
      title: "Futuristic Tech",
      artist: "Digital Sounds",
      duration: 35
    },
    likes: 34560,
    comments: 1876,
    shares: 723,
    views: 198000,
    timestamp: "2024-01-15T06:20:00Z"
  }
];

// Complete TikTok Virtual Gifts Catalog 2025
export const mockGifts = {
  // Low Tier (1-99 Coins)
  basic: [
    { id: 1, name: 'Rose', emoji: '🌹', cost: 1, description: 'Classic rose', tier: 'basic', animation: true },
    { id: 2, name: 'Heart', emoji: '❤️', cost: 5, description: 'Show some love', tier: 'basic', animation: true },
    { id: 3, name: 'Thumbs Up', emoji: '👍', cost: 5, description: 'Great job!', tier: 'basic', animation: false },
    { id: 4, name: 'Clap', emoji: '👏', cost: 10, description: 'Amazing performance', tier: 'basic', animation: true },
    { id: 5, name: 'Ice Cream', emoji: '🍦', cost: 15, description: 'Sweet treat', tier: 'basic', animation: false },
    { id: 6, name: 'Kiss', emoji: '💋', cost: 20, description: 'Sending kisses', tier: 'basic', animation: true },
    { id: 7, name: 'Perfume', emoji: '🌸', cost: 25, description: 'Lovely scent', tier: 'basic', animation: false },
    { id: 8, name: 'Money Gun', emoji: '💸', cost: 30, description: 'Make it rain!', tier: 'basic', animation: true },
    { id: 9, name: 'TikTok', emoji: '🎵', cost: 35, description: 'TikTok love', tier: 'basic', animation: true },
    { id: 10, name: 'Football', emoji: '⚽', cost: 40, description: 'Sports fan', tier: 'basic', animation: false },
    { id: 11, name: 'Cake', emoji: '🎂', cost: 45, description: 'Celebration time', tier: 'basic', animation: true },
    { id: 12, name: 'Guitar', emoji: '🎸', cost: 50, description: 'Music lover', tier: 'basic', animation: false },
  ],

  // Mid Tier (100-999 Coins)
  premium: [
    { id: 13, name: 'Panda', emoji: '🐼', cost: 500, description: 'Cute panda friend', tier: 'premium', animation: true },
    { id: 14, name: 'Rocket', emoji: '🚀', cost: 450, description: 'To the moon!', tier: 'premium', animation: true },
    { id: 15, name: 'Sports Car', emoji: '🏎️', cost: 600, description: 'Fast and furious', tier: 'premium', animation: true },
    { id: 16, name: 'Crown', emoji: '👑', cost: 700, description: 'You are royalty!', tier: 'premium', animation: true },
    { id: 17, name: 'Diamond Ring', emoji: '💍', cost: 800, description: 'Precious gem', tier: 'premium', animation: true },
    { id: 18, name: 'Fireworks', emoji: '🎆', cost: 900, description: 'Spectacular show', tier: 'premium', animation: true },
  ],

  // High Tier (1000-9999 Coins)
  luxury: [
    { id: 19, name: 'Galaxy', emoji: '🌌', cost: 1000, description: 'Cosmic beauty', tier: 'luxury', animation: true },
    { id: 20, name: 'Peacock', emoji: '🦚', cost: 15000, description: 'Majestic bird', tier: 'luxury', animation: true },
    { id: 21, name: 'Castle', emoji: '🏰', cost: 15000, description: 'Royal fortress', tier: 'luxury', animation: true },
    { id: 22, name: 'Pirate Ship', emoji: '⛵', cost: 15000, description: 'Sail the seas', tier: 'luxury', animation: true },
    { id: 23, name: 'Diamond Flight', emoji: '✈️💎', cost: 18000, description: 'Luxury travel', tier: 'luxury', animation: true },
    { id: 24, name: 'Party Boat', emoji: '🛥️', cost: 19999, description: 'Party on water', tier: 'luxury', animation: true },
    { id: 25, name: 'Phoenix', emoji: '🔥🦅', cost: 25999, description: 'Rise from ashes', tier: 'luxury', animation: true },
    { id: 26, name: 'Griffin', emoji: '🦅', cost: 25999, description: 'Mythical creature', tier: 'luxury', animation: true },
    { id: 27, name: 'Dragon Flame', emoji: '🐉', cost: 26999, description: 'Dragon power', tier: 'luxury', animation: true },
  ],

  // Ultra Tier (10000+ Coins)
  ultimate: [
    { id: 28, name: 'Lion', emoji: '🦁', cost: 29999, description: 'King of jungle', tier: 'ultimate', animation: true },
    { id: 29, name: 'Golden Sports Car', emoji: '🏎️✨', cost: 30000, description: 'Ultimate luxury', tier: 'ultimate', animation: true },
    { id: 30, name: 'Zeus', emoji: '⚡👑', cost: 34000, description: 'God of thunder', tier: 'ultimate', animation: true },
    { id: 31, name: 'TikTok Stars', emoji: '⭐🎵', cost: 39999, description: 'Stardom achieved', tier: 'ultimate', animation: true },
    { id: 32, name: 'TikTok Universe', emoji: '🌌🎵', cost: 44999, description: 'Universal fame', tier: 'ultimate', animation: true },
  ]
};

// Predefined Token Packages + Custom Options
export const predefinedPackages = [
  { id: 'starter', coins: 100, price: 0.99, bonus: 0, popular: false, badge: 'Starter' },
  { id: 'basic', coins: 500, price: 4.99, bonus: 50, popular: false, badge: null },
  { id: 'popular', coins: 1200, price: 9.99, bonus: 200, popular: true, badge: 'Most Popular' },
  { id: 'premium', coins: 2500, price: 19.99, bonus: 500, popular: false, badge: null },
  { id: 'deluxe', coins: 6500, price: 49.99, bonus: 1500, popular: false, badge: 'Best Value' },
  { id: 'ultimate', coins: 13000, price: 99.99, bonus: 3500, popular: false, badge: null },
  { id: 'mega', coins: 25000, price: 199.99, bonus: 8000, popular: false, badge: 'Mega Deal' },
  { id: 'super', coins: 50000, price: 399.99, bonus: 20000, popular: false, badge: 'Super Pack' },
  { id: 'legend', coins: 100000, price: 749.99, bonus: 50000, popular: false, badge: 'Legend' },
  { id: 'god', coins: 250000, price: 1499.99, bonus: 150000, popular: false, badge: 'God Tier' },
  { id: 'universe', coins: 500000, price: 2999.99, bonus: 400000, popular: false, badge: 'Universe' },
  { id: 'infinity', coins: 1000000, price: 4999.99, bonus: 1000000, popular: false, badge: 'Infinity' },
];

// Shop Items Data
export const mockShopItems = [
  {
    id: 1,
    name: 'Dance Queen Official T-Shirt',
    price: 24.99,
    originalPrice: 29.99,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
    category: 'merch',
    rating: 4.8,
    reviews: 156,
    sales: 892,
    badge: '20% OFF'
  },
  {
    id: 2,
    name: 'Premium Dance Course',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1547153760-18fc86324498?w=400&h=400&fit=crop',
    category: 'courses',
    rating: 4.9,
    reviews: 234,
    sales: 1205,
    badge: 'BESTSELLER'
  },
  {
    id: 3,
    name: 'Custom Phone Case',
    price: 19.99,
    image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
    category: 'accessories',
    rating: 4.6,
    reviews: 89,
    sales: 345
  },
  {
    id: 4,
    name: 'Digital Wallpaper Pack',
    price: 2.99,
    image: 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=400&fit=crop',
    category: 'digital',
    rating: 4.7,
    reviews: 67,
    sales: 1567
  },
  {
    id: 5,
    name: 'Signed Poster',
    price: 15.99,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
    category: 'merch',
    rating: 4.9,
    reviews: 123,
    sales: 456,
    badge: 'LIMITED'
  },
  {
    id: 6,
    name: 'Dance Sticker Pack',
    price: 7.99,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
    category: 'accessories',
    rating: 4.5,
    reviews: 45,
    sales: 789
  }
];

export const mockUsers = [
  {
    id: 1,
    username: "dancequeen",
    displayName: "Dance Queen 💃",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b6c5?w=150&h=150&fit=crop&crop=face",
    verified: true,
    followers: 125000,
    following: 342,
    likes: 890000,
    bio: "Professional dancer & choreographer ✨ Teaching dance worldwide 🌍",
    videos: 156,
    hasShop: true,
    shopStats: {
      rating: 4.8,
      sales: 2134,
      products: 12
    }
  },
  {
    id: 2,
    username: "foodielove",
    displayName: "Foodie Love 🍕",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    verified: false,
    followers: 45600,
    following: 189,
    likes: 234000,
    bio: "Quick & easy recipes for busy people 👨‍🍳 DM for collabs!",
    videos: 89,
    hasShop: true,
    shopStats: {
      rating: 4.6,
      sales: 856,
      products: 8
    }
  }
];

export const mockComments = [
  {
    id: 1,
    videoId: 1,
    user: {
      username: "user123",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=50&h=50&fit=crop&crop=face"
    },
    text: "This is amazing! 🔥🔥🔥",
    likes: 45,
    timestamp: "2024-01-15T10:45:00Z"
  },
  {
    id: 2,
    videoId: 1,
    user: {
      username: "dancer_girl",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=50&h=50&fit=crop&crop=face"
    },
    text: "Can you teach me this dance? 💃",
    likes: 23,
    timestamp: "2024-01-15T10:50:00Z"
  }
];