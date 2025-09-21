import React, { useState, useEffect, useCallback } from 'react';
import VideoPlayer from './VideoPlayer';
import VideoSidebar from './VideoSidebar';
import VideoInfo from './VideoInfo';

const VideoFeed = ({ videos, currentIndex, onVideoChange, videoRefs, onShowShop }) => {
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // Handle swipe detection
  const minSwipeDistance = 50;

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientY);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientY);
  };

  const onTouchEnd = useCallback(() => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isUpSwipe = distance > minSwipeDistance;
    const isDownSwipe = distance < -minSwipeDistance;

    if (isUpSwipe && currentIndex < videos.length - 1) {
      onVideoChange(currentIndex + 1);
    }
    if (isDownSwipe && currentIndex > 0) {
      onVideoChange(currentIndex - 1);
    }
  }, [touchStart, touchEnd, currentIndex, videos.length, onVideoChange]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp' && currentIndex > 0) {
        onVideoChange(currentIndex - 1);
      }
      if (e.key === 'ArrowDown' && currentIndex < videos.length - 1) {
        onVideoChange(currentIndex + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, videos.length, onVideoChange]);

  const currentVideo = videos[currentIndex];

  return (
    <div 
      className="h-full w-full relative overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchMove={onTouchMove}
      onTouchEnd={onTouchEnd}
    >
      {/* Video Player */}
      <VideoPlayer 
        video={currentVideo}
        isActive={true}
        videoRef={(el) => (videoRefs.current[currentIndex] = el)}
      />
      
      {/* Video Sidebar - Right side interactions */}
      <VideoSidebar video={currentVideo} onShowShop={onShowShop} />
      
      {/* Video Information - Bottom overlay */}
      <VideoInfo video={currentVideo} />
      
      {/* Video Counter Indicator */}
      <div className="absolute top-4 right-4 z-30 bg-black bg-opacity-50 px-3 py-1 rounded-full text-xs text-white">
        {currentIndex + 1} / {videos.length}
      </div>
    </div>
  );
};

export default VideoFeed;