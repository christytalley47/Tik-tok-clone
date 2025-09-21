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
      followers: 125000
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
      followers: 45600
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
      followers: 290000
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
      followers: 780000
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
      followers: 567000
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
    videos: 156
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
    videos: 89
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