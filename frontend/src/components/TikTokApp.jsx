import React, { useState, useRef } from 'react';
import VideoFeed from './VideoFeed';
import BottomNavigation from './BottomNavigation';
import UserShop from './UserShop';
import TokenShop from './TokenShop';
import { mockVideos } from '../data/mockData';

const TikTokApp = () => {
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('home');
  const [currentView, setCurrentView] = useState('main'); // main, shop, tokenShop
  const [selectedUser, setSelectedUser] = useState(null);
  const videoRefs = useRef([]);

  const handleVideoChange = (index) => {
    setCurrentVideoIndex(index);
  };

  const handleShowShop = (user) => {
    setSelectedUser(user);
    setCurrentView('shop');
  };

  const handleShowTokenShop = () => {
    setCurrentView('tokenShop');
  };

  const handleBackToMain = () => {
    setCurrentView('main');
    setSelectedUser(null);
  };

  const renderContent = () => {
    // Handle special views first
    if (currentView === 'shop' && selectedUser) {
      return <UserShop user={selectedUser} onBack={handleBackToMain} />;
    }
    
    if (currentView === 'tokenShop') {
      return <TokenShop onBack={handleBackToMain} />;
    }

    // Handle main tab content
    switch (activeTab) {
      case 'home':
        return (
          <VideoFeed 
            videos={mockVideos} 
            currentIndex={currentVideoIndex}
            onVideoChange={handleVideoChange}
            videoRefs={videoRefs}
            onShowShop={handleShowShop}
          />
        );
      case 'discover':
        return <div className="flex items-center justify-center h-full text-white">Discover Page</div>;
      case 'upload':
        return <div className="flex items-center justify-center h-full text-white">Upload Page</div>;
      case 'inbox':
        return <div className="flex items-center justify-center h-full text-white">Inbox Page</div>;
      case 'profile':
        return <div className="flex items-center justify-center h-full text-white">Profile Page</div>;
      default:
        return (
          <VideoFeed 
            videos={mockVideos} 
            currentIndex={currentVideoIndex}
            onVideoChange={handleVideoChange}
            videoRefs={videoRefs}
            onShowShop={handleShowShop}
          />
        );
    }
  };

  return (
    <div className="h-screen bg-black text-white overflow-hidden relative">
      {/* Main Content */}
      <div className="h-full pb-16">
        {renderContent()}
      </div>
      
      {/* Bottom Navigation - Only show on main view */}
      {currentView === 'main' && (
        <BottomNavigation 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          onShowTokenShop={handleShowTokenShop}
        />
      )}
    </div>
  );
};

export default TikTokApp;