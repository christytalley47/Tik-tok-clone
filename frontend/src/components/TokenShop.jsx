import React, { useState } from 'react';
import { ArrowLeft, Coins, CreditCard, Smartphone, Wallet, Plus, Zap } from 'lucide-react';
import { predefinedPackages } from '../data/mockData';

const TokenShop = ({ onBack }) => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showCustom, setShowCustom] = useState(false);
  const [customAmount, setCustomAmount] = useState('');
  const [customCoins, setCustomCoins] = useState(0);

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'paypal', name: 'PayPal', icon: Wallet },
    { id: 'apple', name: 'Apple Pay', icon: Smartphone },
    { id: 'google', name: 'Google Pay', icon: Smartphone },
  ];

  // Calculate coins based on custom amount (1 coin = $0.0133)
  const calculateCustomCoins = (amount) => {
    const baseCoins = Math.floor(amount / 0.0133);
    let bonus = 0;
    
    // Bonus tiers for custom packages
    if (amount >= 1000) bonus = Math.floor(baseCoins * 1.5); // 150% bonus for $1000+
    else if (amount >= 500) bonus = Math.floor(baseCoins * 1.0); // 100% bonus for $500+
    else if (amount >= 200) bonus = Math.floor(baseCoins * 0.75); // 75% bonus for $200+
    else if (amount >= 100) bonus = Math.floor(baseCoins * 0.5); // 50% bonus for $100+
    else if (amount >= 50) bonus = Math.floor(baseCoins * 0.25); // 25% bonus for $50+
    else if (amount >= 20) bonus = Math.floor(baseCoins * 0.1); // 10% bonus for $20+
    
    return { baseCoins, bonus, totalCoins: baseCoins + bonus };
  };

  const handleCustomAmountChange = (value) => {
    const amount = parseFloat(value) || 0;
    if (amount >= 0.99 && amount <= 9999) {
      setCustomAmount(value);
      const { totalCoins } = calculateCustomCoins(amount);
      setCustomCoins(totalCoins);
    } else {
      setCustomAmount(value);
      setCustomCoins(0);
    }
  };

  const handlePurchase = () => {
    const packageToBuy = showCustom && customAmount 
      ? {
          coins: customCoins,
          price: parseFloat(customAmount),
          custom: true
        }
      : selectedPackage;
      
    if (!packageToBuy) return;
    
    // In real app, this would process payment
    console.log(`Purchasing ${packageToBuy.coins} coins for $${packageToBuy.price}`);
    // Show success modal or redirect to payment processor
  };

  const formatNumber = (num) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toLocaleString();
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
            <div>
              <h1 className="text-xl font-bold">Buy Coins</h1>
              <p className="text-gray-400 text-sm">Get coins to send gifts & support creators</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 bg-yellow-500 px-3 py-1 rounded-full">
            <Coins className="w-4 h-4 text-black" />
            <span className="text-black font-semibold text-sm">25K</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Package Type Toggle */}
        <div className="flex mb-6 bg-gray-900 rounded-xl p-1">
          <button
            onClick={() => setShowCustom(false)}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              !showCustom 
                ? 'bg-purple-500 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Predefined Packages
          </button>
          <button
            onClick={() => setShowCustom(true)}
            className={`flex-1 py-3 px-4 rounded-lg font-medium transition-all ${
              showCustom 
                ? 'bg-purple-500 text-white' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Custom Amount
          </button>
        </div>

        {/* Custom Amount Input */}
        {showCustom && (
          <div className="mb-6 bg-gray-900 rounded-xl p-4">
            <h3 className="text-lg font-semibold mb-3 text-white">Custom Package</h3>
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-2">Enter Amount ($0.99 - $9,999)</label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">$</span>
                <input
                  type="number"
                  value={customAmount}
                  onChange={(e) => handleCustomAmountChange(e.target.value)}
                  min="0.99"
                  max="9999"
                  step="0.01"
                  placeholder="0.99"
                  className="w-full bg-gray-800 text-white pl-8 pr-4 py-3 rounded-lg border border-gray-700 focus:border-purple-500 focus:outline-none"
                />
              </div>
            </div>
            
            {customAmount && parseFloat(customAmount) >= 0.99 && parseFloat(customAmount) <= 9999 && (
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-400">Base Coins:</span>
                  <span className="text-white">{formatNumber(calculateCustomCoins(parseFloat(customAmount)).baseCoins)}</span>
                </div>
                {calculateCustomCoins(parseFloat(customAmount)).bonus > 0 && (
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-green-400">Bonus Coins:</span>
                    <span className="text-green-400">+{formatNumber(calculateCustomCoins(parseFloat(customAmount)).bonus)}</span>
                  </div>
                )}
                <div className="border-t border-gray-700 pt-2 flex justify-between items-center">
                  <span className="text-white font-semibold">Total Coins:</span>
                  <span className="text-white font-bold text-lg">
                    {formatNumber(calculateCustomCoins(parseFloat(customAmount)).totalCoins)}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Predefined Packages */}
        {!showCustom && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4 text-white">Choose Package</h2>
            <div className="grid grid-cols-2 gap-3">
              {predefinedPackages.map((pkg) => (
                <button
                  key={pkg.id}
                  onClick={() => setSelectedPackage(pkg)}
                  className={`relative p-4 rounded-xl border-2 transition-all ${
                    selectedPackage?.id === pkg.id
                      ? 'border-purple-500 bg-purple-500/10'
                      : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                  } ${pkg.popular ? 'ring-2 ring-yellow-500' : ''}`}
                >
                  {pkg.badge && (
                    <div className={`absolute -top-2 left-1/2 transform -translate-x-1/2 text-black text-xs px-3 py-1 rounded-full font-bold ${
                      pkg.popular ? 'bg-yellow-500' : pkg.badge === 'Best Value' ? 'bg-green-500' : 'bg-blue-500'
                    }`}>
                      {pkg.badge}
                    </div>
                  )}
                  
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-1 mb-2">
                      <Coins className="w-6 h-6 text-yellow-500" />
                      <span className="text-2xl font-bold text-white">
                        {formatNumber(pkg.coins)}
                      </span>
                    </div>
                    
                    {pkg.bonus > 0 && (
                      <div className="text-green-400 text-sm font-medium mb-2">
                        +{formatNumber(pkg.bonus)} Bonus!
                      </div>
                    )}
                    
                    <div className="text-xl font-bold text-white">${pkg.price}</div>
                    <div className="text-gray-400 text-xs">
                      ${(pkg.price / (pkg.coins + pkg.bonus) * 1000).toFixed(3)}/1K coins
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Payment Methods */}
        {((selectedPackage && !showCustom) || (showCustom && customCoins > 0)) && (
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4 text-white">Payment Method</h2>
            <div className="space-y-3">
              {paymentMethods.map((method) => {
                const Icon = method.icon;
                return (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === method.id
                        ? 'border-purple-500 bg-purple-500/10'
                        : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="w-6 h-6 text-white" />
                      <span className="text-white font-medium">{method.name}</span>
                    </div>
                    <div className={`w-4 h-4 rounded-full border-2 ${
                      paymentMethod === method.id
                        ? 'border-purple-500 bg-purple-500'
                        : 'border-gray-500'
                    }`} />
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Purchase Summary */}
        {((selectedPackage && !showCustom) || (showCustom && customCoins > 0)) && (
          <div className="bg-gray-900 rounded-xl p-4 mb-6">
            <h3 className="text-lg font-semibold mb-3 text-white flex items-center space-x-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              <span>Order Summary</span>
            </h3>
            <div className="space-y-2 mb-4">
              {showCustom ? (
                <>
                  <div className="flex justify-between text-white">
                    <span>{formatNumber(calculateCustomCoins(parseFloat(customAmount)).baseCoins)} Coins</span>
                    <span>${customAmount}</span>
                  </div>
                  {calculateCustomCoins(parseFloat(customAmount)).bonus > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Bonus Coins</span>
                      <span>+{formatNumber(calculateCustomCoins(parseFloat(customAmount)).bonus)}</span>
                    </div>
                  )}
                  <div className="border-t border-gray-700 pt-2 flex justify-between text-white font-bold">
                    <span>Total: {formatNumber(customCoins)} Coins</span>
                    <span>${customAmount}</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex justify-between text-white">
                    <span>{formatNumber(selectedPackage.coins)} Coins</span>
                    <span>${selectedPackage.price}</span>
                  </div>
                  {selectedPackage.bonus > 0 && (
                    <div className="flex justify-between text-green-400">
                      <span>Bonus Coins</span>
                      <span>+{formatNumber(selectedPackage.bonus)}</span>
                    </div>
                  )}
                  <div className="border-t border-gray-700 pt-2 flex justify-between text-white font-bold">
                    <span>Total: {formatNumber(selectedPackage.coins + selectedPackage.bonus)} Coins</span>
                    <span>${selectedPackage.price}</span>
                  </div>
                </>
              )}
            </div>
            
            <button
              onClick={handlePurchase}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all flex items-center justify-center space-x-2"
            >
              <CreditCard className="w-5 h-5" />
              <span>Complete Purchase</span>
            </button>
          </div>
        )}

        {/* Terms */}
        <div className="text-gray-400 text-xs text-center">
          <p>By purchasing, you agree to our Terms of Service and Privacy Policy.</p>
          <p className="mt-1">Coins are non-refundable virtual currency for digital gifts.</p>
          <p className="mt-1">Custom packages offer better bonus rates for larger purchases.</p>
        </div>
      </div>
    </div>
  );
};

export default TokenShop;