import React, { useState } from 'react';
import { ArrowLeft, Coins, CreditCard, Smartphone, Wallet } from 'lucide-react';

const TokenShop = ({ onBack }) => {
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('card');

  const coinPackages = [
    { id: 1, coins: 100, price: 0.99, bonus: 0, popular: false },
    { id: 2, coins: 500, price: 4.99, bonus: 50, popular: false },
    { id: 3, coins: 1200, price: 9.99, bonus: 200, popular: true },
    { id: 4, coins: 2500, price: 19.99, bonus: 500, popular: false },
    { id: 5, coins: 6500, price: 49.99, bonus: 1500, popular: false },
    { id: 6, coins: 13000, price: 99.99, bonus: 3500, popular: false },
  ];

  const paymentMethods = [
    { id: 'card', name: 'Credit/Debit Card', icon: CreditCard },
    { id: 'paypal', name: 'PayPal', icon: Wallet },
    { id: 'apple', name: 'Apple Pay', icon: Smartphone },
    { id: 'google', name: 'Google Pay', icon: Smartphone },
  ];

  const handlePurchase = () => {
    if (!selectedPackage) return;
    
    // In real app, this would process payment
    console.log(`Purchasing ${selectedPackage.coins} coins for $${selectedPackage.price}`);
    // Show success modal or redirect to payment processor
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
              <p className="text-gray-400 text-sm">Get coins to send gifts</p>
            </div>
          </div>
          <div className="flex items-center space-x-1 bg-yellow-500 px-3 py-1 rounded-full">
            <Coins className="w-4 h-4 text-black" />
            <span className="text-black font-semibold text-sm">2,500</span>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Coin Packages */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold mb-4 text-white">Choose Package</h2>
          <div className="grid grid-cols-2 gap-3">
            {coinPackages.map((pkg) => (
              <button
                key={pkg.id}
                onClick={() => setSelectedPackage(pkg)}
                className={`relative p-4 rounded-xl border-2 transition-all ${
                  selectedPackage?.id === pkg.id
                    ? 'border-purple-500 bg-purple-500/10'
                    : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                } ${pkg.popular ? 'ring-2 ring-yellow-500' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black text-xs px-3 py-1 rounded-full font-bold">
                    POPULAR
                  </div>
                )}
                
                <div className="text-center">
                  <div className="flex items-center justify-center space-x-1 mb-2">
                    <Coins className="w-6 h-6 text-yellow-500" />
                    <span className="text-2xl font-bold text-white">
                      {pkg.coins.toLocaleString()}
                    </span>
                  </div>
                  
                  {pkg.bonus > 0 && (
                    <div className="text-green-400 text-sm font-medium mb-2">
                      +{pkg.bonus} Bonus!
                    </div>
                  )}
                  
                  <div className="text-xl font-bold text-white">${pkg.price}</div>
                  <div className="text-gray-400 text-xs">
                    ${(pkg.price / (pkg.coins + pkg.bonus) * 1000).toFixed(2)}/1K coins
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        {selectedPackage && (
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
        {selectedPackage && (
          <div className="bg-gray-900 rounded-xl p-4 mb-6">
            <h3 className="text-lg font-semibold mb-3 text-white">Order Summary</h3>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-white">
                <span>{selectedPackage.coins.toLocaleString()} Coins</span>
                <span>${selectedPackage.price}</span>
              </div>
              {selectedPackage.bonus > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Bonus Coins</span>
                  <span>+{selectedPackage.bonus}</span>
                </div>
              )}
              <div className="border-t border-gray-700 pt-2 flex justify-between text-white font-bold">
                <span>Total: {(selectedPackage.coins + selectedPackage.bonus).toLocaleString()} Coins</span>
                <span>${selectedPackage.price}</span>
              </div>
            </div>
            
            <button
              onClick={handlePurchase}
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl font-semibold hover:from-purple-600 hover:to-pink-600 transition-all"
            >
              Complete Purchase
            </button>
          </div>
        )}

        {/* Terms */}
        <div className="text-gray-400 text-xs text-center">
          <p>By purchasing, you agree to our Terms of Service and Privacy Policy.</p>
          <p className="mt-1">Coins are non-refundable virtual currency.</p>
        </div>
      </div>
    </div>
  );
};

export default TokenShop;