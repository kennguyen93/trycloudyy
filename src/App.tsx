import React, { useState, useEffect } from 'react';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Header } from './components/Header';
import { ProductOverview } from './components/ProductOverview';
import { FormulasGrid } from './components/FormulasGrid';
import { ReviewsSection } from './components/ReviewsSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { SupportChatModal } from './components/SupportChatModal';
import { AccessibilityModal } from './components/AccessibilityModal';
import { CartItem } from './types';
import heroImage1 from './assets/images/cloudy_starter_kit_1785287520269.jpg';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [redirectSeconds, setRedirectSeconds] = useState(6);
  const REDIRECT_URL = 'https://trycloudy.com/ken-nguyen';

  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: 'cloudy-starter-kit',
      name: 'Cloudy Starter Kit',
      variant: '4 Plant-Powered Formulas (Melatonin, Calm, Focus, Caffeine)',
      price: 29.99,
      originalPrice: 49.99,
      quantity: 1,
      image: heroImage1,
    },
  ]);

  // Automatic anonymous redirect countdown timer
  useEffect(() => {
    if (redirectSeconds <= 0) {
      // Create a hidden link with rel="noreferrer" to completely strip referral HTTP headers
      const a = document.createElement('a');
      a.href = REDIRECT_URL;
      a.rel = 'noreferrer noopener';
      a.target = '_self';
      document.body.appendChild(a);
      a.click();
      return;
    }

    const timer = setInterval(() => {
      setRedirectSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [redirectSeconds]);

  const handleAddToCart = () => {
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-white flex flex-col font-['Plus_Jakarta_Sans',sans-serif] text-slate-900 selection:bg-blue-500 selection:text-white relative">
      
      {/* 1. Top Announcement Offer Banner */}
      <AnnouncementBar />

      {/* 2. Site Header Navigation */}
      <Header cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      {/* 3. Main Product Showcase (Replica of exact requested screenshot layout) */}
      <main className="flex-1">
        <ProductOverview onAddToCart={handleAddToCart} />
        <FormulasGrid />
        <ReviewsSection />
        <FaqSection />
      </main>

      {/* 4. Footer */}
      <Footer />

      {/* 5. Interactive Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
      />

      {/* 6. Floating Action Widgets from Screenshot */}
      <SupportChatModal />
      <AccessibilityModal />

    </div>
  );
}
