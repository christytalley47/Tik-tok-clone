import React, { useState } from 'react';
import { ArrowLeft, ShoppingBag, Star, Heart, Share2, Filter } from 'lucide-react';
import { mockShopItems } from '../data/mockData';

const UserShop = ({ user, onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popular');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'merch', name: 'Merchandise' },
    { id: 'digital', name: 'Digital' },
    { id: 'courses', name: 'Courses' },
    { id: 'accessories', name: 'Accessories' }
  ];

  const filteredItems = mockShopItems.filter(item => 
    selectedCategory === 'all' || item.category === selectedCategory
  );

  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      default: return b.sales - a.sales; // popular
    }
  });

  const handlePurchase = (item) => {
    // In real app, this would handle payment
    console.log(`Purchasing ${item.name} for $${item.price}`);
  };

  return (
    <div className="h-full bg-black text-white overflow-y-auto">
      {/* Header */}
      <div className="sticky top-0 bg-black border-b border-gray-800 z-40">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <button onClick={onBack} className="text-white">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <div className="flex items-center space-x-3">
              <img
                src={user.avatar}
                alt={user.username}
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h1 className="text-xl font-bold">{user.username}'s Shop</h1>
                <p className="text-gray-400 text-sm">{mockShopItems.length} products</p>
              </div>
            </div>
          </div>
          <ShoppingBag className="w-6 h-6 text-white" />
        </div>

        {/* Shop Stats */}
        <div className="px-4 pb-4">
          <div className="flex space-x-6 text-center">
            <div>
              <div className="text-xl font-bold text-white">4.8</div>
              <div className="text-gray-400 text-xs">Rating</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white">2.1K</div>
              <div className="text-gray-400 text-xs">Sales</div>
            </div>
            <div>
              <div className="text-xl font-bold text-white">98%</div>
              <div className="text-gray-400 text-xs">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 py-3 border-b border-gray-800">
        <div className="flex space-x-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all ${
                selectedCategory === category.id
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Sort & Filter */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-800">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-800 text-white text-sm rounded px-3 py-1 border border-gray-700"
          >
            <option value="popular">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
        <span className="text-gray-400 text-sm">{sortedItems.length} items</span>
      </div>

      {/* Products Grid */}
      <div className="p-4">
        <div className="grid grid-cols-2 gap-4">
          {sortedItems.map((item) => (
            <div key={item.id} className="bg-gray-900 rounded-xl overflow-hidden">
              <div className="aspect-square relative">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {item.badge && (
                  <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                    {item.badge}
                  </div>
                )}
                <button className="absolute top-2 right-2 w-8 h-8 bg-black bg-opacity-50 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-white" />
                </button>
              </div>
              
              <div className="p-3">
                <h3 className="text-white font-semibold text-sm mb-1 line-clamp-2">
                  {item.name}
                </h3>
                
                <div className="flex items-center space-x-1 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 ${
                          i < Math.floor(item.rating)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-400 text-xs">({item.reviews})</span>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-white font-bold">${item.price}</span>
                    {item.originalPrice && (
                      <span className="text-gray-500 text-sm line-through ml-1">
                        ${item.originalPrice}
                      </span>
                    )}
                  </div>
                  <span className="text-gray-400 text-xs">{item.sales} sold</span>
                </div>

                <button
                  onClick={() => handlePurchase(item)}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 rounded-lg text-sm font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
                >
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserShop;