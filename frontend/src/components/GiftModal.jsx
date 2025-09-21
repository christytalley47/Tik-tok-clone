import React, { useState } from 'react';
import { X, Gift, Coins, Heart, Star, Crown } from 'lucide-react';
import { mockGifts } from '../data/mockData';

const GiftModal = ({ isOpen, onClose, recipient }) => {
  const [selectedGift, setSelectedGift] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [userCoins, setUserCoins] = useState(25000); // Mock user coins
  const [selectedTier, setSelectedTier] = useState('basic');

  if (!isOpen) return null;

  const giftTiers = [
    { id: 'basic', name: 'Basic', icon: '⭐', range: '1-99 coins' },
    { id: 'premium', name: 'Premium', icon: '💎', range: '100-999 coins' },
    { id: 'luxury', name: 'Luxury', icon: '👑', range: '1K-9K coins' },
    { id: 'ultimate', name: 'Ultimate', icon: '🔥', range: '10K+ coins' }
  ];

  const currentGifts = mockGifts[selectedTier] || [];

  const handleSendGift = () => {
    if (!selectedGift) return;
    
    const totalCost = selectedGift.cost * quantity;
    if (userCoins >= totalCost) {
      setUserCoins(prev => prev - totalCost);
      // In real app, this would send API request and show animated gift
      console.log(`Sent ${quantity} ${selectedGift.name} to ${recipient?.username} for ${totalCost} coins`);
      onClose();
      // Show success toast and animated gift on video
    }
  };

  const getTierColor = (tier) => {
    switch (tier) {
      case 'basic': return 'from-blue-500 to-cyan-500';
      case 'premium': return 'from-purple-500 to-pink-500';
      case 'luxury': return 'from-yellow-500 to-orange-500';
      case 'ultimate': return 'from-red-500 to-rose-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const formatCoins = (coins) => {
    if (coins >= 1000) return `${(coins / 1000).toFixed(1)}K`;
    return coins.toString();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <div className="bg-gray-900 rounded-t-3xl w-full max-w-md h-[80vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700 bg-gray-800">
          <div className="flex items-center space-x-3">
            <Gift className="w-6 h-6 text-purple-400" />
            <div>
              <h3 className="text-white font-semibold">Send Gift</h3>
              <p className="text-gray-400 text-sm">to @{recipient?.username}</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 bg-yellow-500 px-3 py-1 rounded-full">
              <Coins className="w-4 h-4 text-black" />
              <span className="text-black font-semibold text-sm">{formatCoins(userCoins)}</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Gift Tier Tabs */}
        <div className="flex overflow-x-auto bg-gray-800 px-2 py-3 border-b border-gray-700">
          {giftTiers.map((tier) => (
            <button
              key={tier.id}
              onClick={() => {
                setSelectedTier(tier.id);
                setSelectedGift(null);
              }}
              className={`flex-shrink-0 flex flex-col items-center px-4 py-2 mx-1 rounded-lg transition-all ${
                selectedTier === tier.id
                  ? `bg-gradient-to-r ${getTierColor(tier.id)} text-white`
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              <span className="text-lg mb-1">{tier.icon}</span>
              <span className="text-xs font-medium">{tier.name}</span>
              <span className="text-xs opacity-75">{tier.range}</span>
            </button>
          ))}
        </div>

        {/* Gifts Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className="grid grid-cols-4 gap-3 mb-4">
            {currentGifts.map((gift) => (
              <button
                key={gift.id}
                onClick={() => setSelectedGift(gift)}
                disabled={userCoins < gift.cost}
                className={`p-3 rounded-xl border-2 transition-all relative ${
                  selectedGift?.id === gift.id
                    ? `border-purple-500 bg-gradient-to-r ${getTierColor(selectedTier)}/20`
                    : userCoins < gift.cost
                    ? 'border-gray-600 bg-gray-800 opacity-50 cursor-not-allowed'
                    : 'border-gray-600 bg-gray-800 hover:border-gray-500'
                }`}
              >
                {gift.animation && (
                  <div className="absolute top-1 right-1 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                )}
                <div className="text-2xl mb-1">{gift.emoji}</div>
                <div className="text-white text-xs font-medium mb-1 truncate">{gift.name}</div>
                <div className="flex items-center justify-center space-x-1">
                  <Coins className="w-3 h-3 text-yellow-500" />
                  <span className="text-yellow-500 text-xs font-semibold">
                    {formatCoins(gift.cost)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Gift Actions */}
        {selectedGift && (
          <div className="bg-gray-800 p-4 border-t border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <span className="text-4xl">{selectedGift.emoji}</span>
                  {selectedGift.animation && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  )}
                </div>
                <div>
                  <h4 className="text-white font-semibold flex items-center space-x-2">
                    <span>{selectedGift.name}</span>
                    {selectedGift.tier === 'ultimate' && <Crown className="w-4 h-4 text-yellow-500" />}
                  </h4>
                  <p className="text-gray-400 text-sm">{selectedGift.description}</p>
                  <p className="text-xs text-purple-400 capitalize">{selectedGift.tier} Tier</p>
                </div>
              </div>
              <div className="flex items-center space-x-1 text-yellow-500 font-semibold">
                <Coins className="w-4 h-4" />
                <span>{formatCoins(selectedGift.cost * quantity)}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <span className="text-white text-sm">Qty:</span>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-gray-600"
                  >
                    -
                  </button>
                  <span className="text-white font-semibold w-8 text-center">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(99, quantity + 1))}
                    className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center text-white hover:bg-gray-600"
                  >
                    +
                  </button>
                </div>
              </div>
              
              <button
                onClick={handleSendGift}
                disabled={userCoins < selectedGift.cost * quantity}
                className={`px-6 py-2 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all bg-gradient-to-r ${getTierColor(selectedGift.tier)} text-white hover:scale-105`}
              >
                Send Gift
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GiftModal;