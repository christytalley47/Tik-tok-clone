import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const VideoPlayer = ({ video, isActive, videoRef }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const videoElementRef = useRef();

  useEffect(() => {
    if (videoRef && videoElementRef.current) {
      videoRef(videoElementRef.current);
    }
  }, [videoRef]);

  useEffect(() => {
    if (videoElementRef.current) {
      if (isActive && isPlaying) {
        videoElementRef.current.play().catch(console.error);
      } else {
        videoElementRef.current.pause();
      }
    }
  }, [isActive, isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
    setShowControls(true);
    setTimeout(() => setShowControls(false), 2000);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    setShowControls(true);
    setTimeout(() => setShowControls(false), 2000);
  };

  const handleVideoClick = (e) => {
    // Prevent click from bubbling to sidebar
    e.stopPropagation();
    togglePlay();
  };

  return (
    <div className="absolute inset-0 w-full h-full bg-black">
      {/* Video Element */}
      <video
        ref={videoElementRef}
        className="w-full h-full object-cover"
        src={video.videoUrl}
        loop
        muted={isMuted}
        playsInline
        onClick={handleVideoClick}
        onLoadedData={() => {
          if (isActive && isPlaying) {
            videoElementRef.current?.play().catch(console.error);
          }
        }}
      />
      
      {/* Video Controls Overlay */}
      {showControls && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="bg-black bg-opacity-50 rounded-full p-4">
            {isPlaying ? (
              <Pause className="w-12 h-12 text-white" />
            ) : (
              <Play className="w-12 h-12 text-white" />
            )}
          </div>
        </div>
      )}
      
      {/* Mute Button */}
      <button
        onClick={toggleMute}
        className="absolute top-4 left-4 z-30 bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-70 transition-all"
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-white" />
        ) : (
          <Volume2 className="w-5 h-5 text-white" />
        )}
      </button>
      
      {/* Loading placeholder for when video is loading */}
      {!video.videoUrl && (
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
          <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};

export default VideoPlayer;