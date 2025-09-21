import React, { useState } from 'react';
import { X, Gift, Coins, Heart, Star, Crown } from 'lucide-react';
import { mockGifts } from '../data/mockData';

const GiftModal = ({ isOpen, onClose, recipient }) => {
  const [selectedGift, setSelectedGift] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [userCoins, setUserCoins] = useState(2500); // Mock user coins

  if (!isOpen) return null;

  const handleSendGift = () => {
    if (!selectedGift) return;
    
    const totalCost = selectedGift.cost * quantity;
    if (userCoins >= totalCost) {
      setUserCoins(prev => prev - totalCost);
      // In real app, this would send API request
      console.log(`Sent ${quantity} ${selectedGift.name} to ${recipient?.username}`);
      onClose();
      // Show success toast
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <div className="bg-gray-900 rounded-t-3xl w-full max-w-md h-96 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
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
              <span className="text-black font-semibold text-sm">{userCoins.toLocaleString()}</span>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Gifts Grid */}
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="grid grid-cols-4 gap-3 mb-4">
            {mockGifts.map((gift) => (
              <button
                key={gift.id}
                onClick={() => setSelectedGift(gift)}
                className={`p-3 rounded-xl border-2 transition-all ${
                  selectedGift?.id === gift.id
                    ? 'border-purple-500 bg-purple-500/20'
                    : 'border-gray-600 bg-gray-800 hover:border-gray-500'
                }`}
              >
                <div className="text-3xl mb-1">{gift.emoji}</div>
                <div className="text-white text-xs font-medium mb-1">{gift.name}</div>
                <div className="flex items-center justify-center space-x-1">
                  <Coins className="w-3 h-3 text-yellow-500" />
                  <span className="text-yellow-500 text-xs font-semibold">{gift.cost}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Selected Gift Actions */}
          {selectedGift && (
            <div className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="text-4xl">{selectedGift.emoji}</span>
                  <div>
                    <h4 className="text-white font-semibold">{selectedGift.name}</h4>
                    <p className="text-gray-400 text-sm">{selectedGift.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1 text-yellow-500 font-semibold">
                  <Coins className="w-4 h-4" />
                  <span>{selectedGift.cost * quantity}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-white text-sm">Quantity:</span>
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
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  Send Gift
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GiftModal;