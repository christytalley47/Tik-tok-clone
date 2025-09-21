import React, { useState } from 'react';
import { Heart, MessageCircle, Share, MoreHorizontal, Music } from 'lucide-react';

const VideoSidebar = ({ video }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [likeCount, setLikeCount] = useState(video.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(prev => isLiked ? prev - 1 : prev + 1);
  };

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
  };

  const handleComment = () => {
    // In real app, this would open comments modal
    console.log('Open comments');
  };

  const handleShare = () => {
    // In real app, this would open share modal
    console.log('Open share options');
  };

  return (
    <div className="absolute right-2 bottom-20 flex flex-col items-center space-y-4 z-30">
      {/* User Avatar */}
      <div className="relative">
        <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white">
          <img 
            src={video.user.avatar} 
            alt={video.user.username}
            className="w-full h-full object-cover"
          />
        </div>
        {!isFollowing && (
          <button
            onClick={handleFollow}
            className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold hover:bg-red-600 transition-colors"
          >
            +
          </button>
        )}
      </div>

      {/* Like Button */}
      <div className="flex flex-col items-center">
        <button
          onClick={handleLike}
          className="w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all transform hover:scale-110"
        >
          <Heart 
            className={`w-6 h-6 ${isLiked ? 'text-red-500 fill-red-500' : 'text-white'}`}
          />
        </button>
        <span className="text-xs text-white mt-1 font-medium">
          {likeCount >= 1000 ? `${(likeCount / 1000).toFixed(1)}K` : likeCount}
        </span>
      </div>

      {/* Comment Button */}
      <div className="flex flex-col items-center">
        <button
          onClick={handleComment}
          className="w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all transform hover:scale-110"
        >
          <MessageCircle className="w-6 h-6 text-white" />
        </button>
        <span className="text-xs text-white mt-1 font-medium">
          {video.comments >= 1000 ? `${(video.comments / 1000).toFixed(1)}K` : video.comments}
        </span>
      </div>

      {/* Share Button */}
      <div className="flex flex-col items-center">
        <button
          onClick={handleShare}
          className="w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all transform hover:scale-110"
        >
          <Share className="w-6 h-6 text-white" />
        </button>
        <span className="text-xs text-white mt-1 font-medium">
          {video.shares >= 1000 ? `${(video.shares / 1000).toFixed(1)}K` : video.shares}
        </span>
      </div>

      {/* More Options */}
      <button className="w-12 h-12 bg-black bg-opacity-50 rounded-full flex items-center justify-center hover:bg-opacity-70 transition-all transform hover:scale-110">
        <MoreHorizontal className="w-6 h-6 text-white" />
      </button>

      {/* Music Disc */}
      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center animate-spin-slow">
        <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
          <Music className="w-4 h-4 text-white" />
        </div>
      </div>
    </div>
  );
};

export default VideoSidebar;