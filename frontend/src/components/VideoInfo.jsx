import React, { useState } from 'react';
import { Music } from 'lucide-react';

const VideoInfo = ({ video }) => {
  const [showFullDescription, setShowFullDescription] = useState(false);

  const toggleDescription = () => {
    setShowFullDescription(!showFullDescription);
  };

  const formatHashtags = (text) => {
    return text.split(' ').map((word, index) => {
      if (word.startsWith('#')) {
        return (
          <span key={index} className="text-blue-400 font-medium">
            {word}{' '}
          </span>
        );
      }
      return word + ' ';
    });
  };

  return (
    <div className="absolute bottom-16 left-4 right-20 z-20">
      {/* User Info */}
      <div className="flex items-center mb-3">
        <span className="text-white font-semibold text-lg">
          @{video.user.username}
        </span>
        {video.user.verified && (
          <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center ml-2">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        )}
      </div>

      {/* Video Description */}
      <div className="mb-3">
        <p className="text-white text-sm leading-relaxed">
          {showFullDescription 
            ? formatHashtags(video.description)
            : formatHashtags(video.description.length > 100 
                ? video.description.substring(0, 100) + '...' 
                : video.description
              )
          }
          {video.description.length > 100 && (
            <button
              onClick={toggleDescription}
              className="text-gray-300 ml-2 text-sm hover:text-white transition-colors"
            >
              {showFullDescription ? 'less' : 'more'}
            </button>
          )}
        </p>
      </div>

      {/* Music Info */}
      <div className="flex items-center bg-black bg-opacity-50 rounded-full px-3 py-2 max-w-xs">
        <Music className="w-4 h-4 text-white mr-2 flex-shrink-0" />
        <div className="flex overflow-hidden">
          <span className="text-white text-sm whitespace-nowrap animate-marquee">
            {video.music.title} - {video.music.artist}
          </span>
        </div>
      </div>
    </div>
  );
};

export default VideoInfo;