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

// Virtual Gifts Data
export const mockGifts = [
  { id: 1, name: 'Heart', emoji: '❤️', cost: 5, description: 'Show some love' },
  { id: 2, name: 'Rose', emoji: '🌹', cost: 10, description: 'Beautiful rose' },
  { id: 3, name: 'Crown', emoji: '👑', cost: 50, description: 'You are royalty!' },
  { id: 4, name: 'Diamond', emoji: '💎', cost: 100, description: 'Precious gem' },
  { id: 5, name: 'Rocket', emoji: '🚀', cost: 25, description: 'To the moon!' },
  { id: 6, name: 'Fire', emoji: '🔥', cost: 15, description: 'This is lit!' },
  { id: 7, name: 'Star', emoji: '⭐', cost: 20, description: 'You are a star' },
  { id: 8, name: 'Trophy', emoji: '🏆', cost: 75, description: 'Champion!' },
  { id: 9, name: 'Rainbow', emoji: '🌈', cost: 30, description: 'Colorful vibes' },
  { id: 10, name: 'Lightning', emoji: '⚡', cost: 40, description: 'Electric energy' },
  { id: 11, name: 'Unicorn', emoji: '🦄', cost: 200, description: 'Magical unicorn' },
  { id: 12, name: 'Dragon', emoji: '🐉', cost: 500, description: 'Legendary dragon' }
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