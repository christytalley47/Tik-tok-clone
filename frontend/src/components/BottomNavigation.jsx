import React from 'react';
import { Home, Search, Plus, MessageCircle, User, Coins } from 'lucide-react';

const BottomNavigation = ({ activeTab, setActiveTab, onShowTokenShop }) => {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'discover', icon: Search, label: 'Discover' },
    { id: 'upload', icon: Plus, label: 'Upload', isSpecial: true },
    { id: 'inbox', icon: MessageCircle, label: 'Inbox' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-black border-t border-gray-800 px-4 py-2">
      <div className="flex justify-around items-center">
        {/* Coins Button - Left side */}
        <button
          onClick={onShowTokenShop}
          className="flex items-center space-x-1 bg-yellow-500 px-3 py-1 rounded-full hover:bg-yellow-600 transition-colors"
        >
          <Coins className="w-4 h-4 text-black" />
          <span className="text-black text-xs font-semibold">2.5K</span>
        </button>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          if (item.isSpecial) {
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="relative"
              >
                <div className="w-12 h-8 bg-gradient-to-r from-red-500 via-pink-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center py-1 px-2 transition-colors"
            >
              <Icon 
                className={`w-6 h-6 ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`}
              />
              <span 
                className={`text-xs mt-1 ${
                  isActive ? 'text-white' : 'text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default BottomNavigation;