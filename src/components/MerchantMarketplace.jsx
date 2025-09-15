import React, { useState } from 'react';
import { Search, MapPin, Star, ArrowLeft, ShoppingCart, ExternalLink } from 'lucide-react';
import Card from './ui/Card';
import Button from './ui/Button';
import Input from './ui/Input';
import Modal from './ui/Modal';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function MerchantMarketplace({ setCurrentView }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedMerchant, setSelectedMerchant] = useState(null);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'food', name: 'Food & Dining' },
    { id: 'retail', name: 'Retail' },
    { id: 'services', name: 'Services' },
    { id: 'entertainment', name: 'Entertainment' }
  ];

  const merchants = [
    {
      id: 1,
      name: 'Crypto Coffee Co.',
      category: 'food',
      rating: 4.8,
      cashback: 2.5,
      location: 'New York, NY',
      verified: true,
      image: '/api/placeholder/200/120',
      description: 'Premium coffee shop accepting crypto payments',
      products: [
        { id: 1, name: 'Espresso', price: 3.50, description: 'Rich and bold espresso shot' },
        { id: 2, name: 'Cappuccino', price: 4.75, description: 'Creamy cappuccino with art' },
        { id: 3, name: 'Pastry', price: 6.25, description: 'Fresh baked croissant' }
      ]
    },
    {
      id: 2,
      name: 'Tech Gadgets Plus',
      category: 'retail',
      rating: 4.6,
      cashback: 1.8,
      location: 'San Francisco, CA',
      verified: true,
      image: '/api/placeholder/200/120',
      description: 'Latest tech gadgets and accessories',
      products: [
        { id: 1, name: 'Wireless Earbuds', price: 89.99, description: 'High-quality wireless earbuds' },
        { id: 2, name: 'Phone Case', price: 24.99, description: 'Protective phone case' },
        { id: 3, name: 'Charging Cable', price: 19.99, description: 'Fast charging USB-C cable' }
      ]
    },
    {
      id: 3,
      name: 'Wellness Spa',
      category: 'services',
      rating: 4.9,
      cashback: 3.0,
      location: 'Los Angeles, CA',
      verified: true,
      image: '/api/placeholder/200/120',
      description: 'Relaxing spa services and treatments',
      products: [
        { id: 1, name: 'Massage Therapy', price: 120.00, description: '60-minute relaxation massage' },
        { id: 2, name: 'Facial Treatment', price: 85.00, description: 'Rejuvenating facial treatment' },
        { id: 3, name: 'Spa Package', price: 200.00, description: 'Full day spa experience' }
      ]
    },
    {
      id: 4,
      name: 'Gaming Lounge',
      category: 'entertainment',
      rating: 4.7,
      cashback: 2.2,
      location: 'Austin, TX',
      verified: true,
      image: '/api/placeholder/200/120',
      description: 'Gaming lounge with latest consoles and PCs',
      products: [
        { id: 1, name: '1 Hour Gaming', price: 15.00, description: 'One hour gaming session' },
        { id: 2, name: 'Private Room', price: 45.00, description: 'Private gaming room for 4 hours' },
        { id: 3, name: 'Tournament Entry', price: 25.00, description: 'Entry to weekly tournament' }
      ]
    }
  ];

  const filteredMerchants = merchants.filter(merchant => {
    const matchesSearch = merchant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         merchant.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || merchant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleMerchantSelect = (merchant) => {
    setSelectedMerchant(merchant);
  };

  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setShowPaymentModal(true);
  };

  if (selectedMerchant) {
    return (
      <MerchantDetail
        merchant={selectedMerchant}
        onBack={() => setSelectedMerchant(null)}
        onProductSelect={handleProductSelect}
      />
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={() => setCurrentView('dashboard')}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold">Merchant Marketplace</h1>
          <p className="text-textSecondary">Discover stores that accept GHO and earn cashback</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-4">
        <div className="flex-1">
          <Input
            placeholder="Search merchants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </div>
        <div className="flex space-x-2 overflow-x-auto">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === category.id
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border hover:bg-primary/10'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      {/* Merchants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMerchants.map((merchant) => (
          <MerchantCard
            key={merchant.id}
            merchant={merchant}
            onClick={() => handleMerchantSelect(merchant)}
          />
        ))}
      </div>

      {/* Payment Modal */}
      {showPaymentModal && selectedProduct && (
        <PaymentModal
          product={selectedProduct}
          merchant={selectedMerchant}
          onClose={() => {
            setShowPaymentModal(false);
            setSelectedProduct(null);
          }}
        />
      )}
    </div>
  );
}

function MerchantCard({ merchant, onClick }) {
  return (
    <Card className="cursor-pointer hover:shadow-modal transition-all duration-250 group" onClick={onClick}>
      <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-t-lg"></div>
      <div className="p-4 space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold group-hover:text-primary transition-colors">{merchant.name}</h3>
          {merchant.verified && (
            <div className="bg-accent/10 text-accent text-xs px-2 py-1 rounded">Verified</div>
          )}
        </div>
        
        <p className="text-sm text-textSecondary">{merchant.description}</p>
        
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <Star className="w-4 h-4 text-yellow-500 fill-current" />
            <span>{merchant.rating}</span>
          </div>
          <div className="flex items-center space-x-1 text-textSecondary">
            <MapPin className="w-3 h-3" />
            <span>{merchant.location}</span>
          </div>
        </div>
        
        <div className="flex justify-between items-center pt-2 border-t border-border">
          <span className="text-accent font-semibold">{merchant.cashback}% Cashback</span>
          <Button variant="outline" size="sm">
            View Store
          </Button>
        </div>
      </div>
    </Card>
  );
}

function MerchantDetail({ merchant, onBack, onProductSelect }) {
  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="w-4 h-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold">{merchant.name}</h1>
          <p className="text-textSecondary">{merchant.description}</p>
        </div>
      </div>

      {/* Merchant Info */}
      <Card className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg"></div>
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                <span className="font-semibold">{merchant.rating}</span>
              </div>
              <div className="flex items-center space-x-2 text-textSecondary">
                <MapPin className="w-4 h-4" />
                <span>{merchant.location}</span>
              </div>
              {merchant.verified && (
                <div className="bg-accent/10 text-accent text-sm px-3 py-1 rounded">Verified</div>
              )}
            </div>
            <div className="bg-accent/10 rounded-lg p-4">
              <h3 className="font-semibold text-accent mb-2">Earn {merchant.cashback}% Cashback</h3>
              <p className="text-sm text-textSecondary">
                Get rewarded for every purchase you make with GHO at this merchant.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Products */}
      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Products & Services</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {merchant.products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              cashback={merchant.cashback}
              onClick={() => onProductSelect(product)}
            />
          ))}
        </div>
      </Card>
    </div>
  );
}

function ProductCard({ product, cashback, onClick }) {
  const reward = (product.price * cashback / 100).toFixed(2);
  
  return (
    <Card className="p-4 cursor-pointer hover:shadow-card transition-all duration-250 group" onClick={onClick}>
      <div className="space-y-3">
        <h4 className="font-semibold group-hover:text-primary transition-colors">{product.name}</h4>
        <p className="text-sm text-textSecondary">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-lg font-bold">{product.price.toFixed(2)} GHO</span>
          <span className="text-sm text-accent">+{reward} reward</span>
        </div>
        <Button className="w-full" size="sm">
          <ShoppingCart className="w-4 h-4 mr-2" />
          Buy Now
        </Button>
      </div>
    </Card>
  );
}

function PaymentModal({ product, merchant, onClose }) {
  const { createSession } = usePaymentContext();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      await createSession();
      setPaymentComplete(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  if (paymentComplete) {
    return (
      <Modal onClose={onClose}>
        <div className="text-center space-y-4">
          <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto">
            <div className="w-8 h-8 bg-accent rounded-full"></div>
          </div>
          <h3 className="text-xl font-semibold">Payment Successful!</h3>
          <p className="text-textSecondary">Your purchase has been completed successfully.</p>
        </div>
      </Modal>
    );
  }

  return (
    <Modal onClose={onClose}>
      <div className="space-y-6">
        <h3 className="text-xl font-semibold">Complete Purchase</h3>
        
        <div className="bg-surface border border-border rounded-lg p-4 space-y-3">
          <div className="flex justify-between">
            <span>Product:</span>
            <span className="font-semibold">{product.name}</span>
          </div>
          <div className="flex justify-between">
            <span>Price:</span>
            <span className="font-semibold">{product.price.toFixed(2)} GHO</span>
          </div>
          <div className="flex justify-between">
            <span>Cashback:</span>
            <span className="text-accent font-semibold">
              +{(product.price * merchant.cashback / 100).toFixed(2)} GHO
            </span>
          </div>
          <hr className="border-border" />
          <div className="flex justify-between text-lg">
            <span className="font-semibold">Total:</span>
            <span className="font-bold">{product.price.toFixed(2)} GHO</span>
          </div>
        </div>
        
        <div className="flex space-x-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button
            onClick={handlePayment}
            disabled={isProcessing}
            className="flex-1"
          >
            {isProcessing ? 'Processing...' : 'Pay with GHO'}
          </Button>
        </div>
      </div>
    </Modal>
  );
}