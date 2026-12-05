import React, { useState, useEffect } from 'react';
import { Product, CartItem, Order, ProductCategory } from './types';
import { PRODUCTS } from './data/products';
import { NoticeBanner } from './components/NoticeBanner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CustomArtBuilder } from './components/CustomArtBuilder';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderTracker } from './components/OrderTracker';
import { ReviewsSection } from './components/ReviewsSection';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { Footer } from './components/Footer';
import { Search, Sparkles, X } from 'lucide-react';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Cart state persisted to localStorage
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('paint_petal_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Orders state persisted to localStorage
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem('paint_petal_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modal controls
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    localStorage.setItem('paint_petal_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem('paint_petal_orders', JSON.stringify(orders));
  }, [orders]);

  // Add item to cart
  const handleAddToCart = (product: Product, customText?: string) => {
    setCartItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) => item.product.id === product.id && item.customText === customText
      );

      if (existingIdx > -1) {
        const updated = [...prev];
        updated[existingIdx].quantity += 1;
        return updated;
      }

      return [
        ...prev,
        {
          id: `${product.id}-${Date.now()}`,
          product,
          quantity: 1,
          customText,
        },
      ];
    });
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

  const handleOrderPlaced = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);
  };

  // Filter products by category and search
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const categoryLabel =
      p.category === 'paintings'
        ? 'painting'
        : p.category === 'frames'
        ? 'frames wall decor'
        : p.category;
    const matchesSearch =
      !normalizedQuery ||
      p.title.toLowerCase().includes(normalizedQuery) ||
      p.description.toLowerCase().includes(normalizedQuery) ||
      p.dimensions.toLowerCase().includes(normalizedQuery) ||
      categoryLabel.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col font-sans bg-[#FFFDF9] text-[#2B2B2B]">
      
      {/* 1. Mandatory Top Notice Banner */}
      <NoticeBanner />

      {/* 2. Header */}
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
        onOpenCustomBuilder={() => {
          const el = document.getElementById('custom-builder');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        activeCategory={activeCategory}
        onSelectCategory={(cat) => setActiveCategory(cat)}
        searchQuery={searchQuery}
        onSearchChange={(q) => setSearchQuery(q)}
      />

      {/* 3. Hero Section */}
      <Hero
        onExploreClick={() => {
          const el = document.getElementById('catalog-section');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onCustomClick={() => {
          const el = document.getElementById('custom-builder');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />

      {/* Main Body Content */}
      <main className="flex-1">
        
        {/* 4. Product Catalog Section */}
        <section id="catalog-section" className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-[#FAF3E0] pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#5B7051] uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Original Studio Artworks</span>
              </div>
              <h2 className="font-playfair text-3xl font-extrabold text-[#1B2B4C] mt-1">
                Handcrafted Creations Collection
              </h2>
            </div>

            {/* Enhanced Product Search Bar */}
            <div className="w-full md:w-96 space-y-2">
              <div className="relative">
                <Search className="w-4 h-4 text-[#C86D82] absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="Search resin keychains, bookmarks, tote bags, mugs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs sm:text-sm pl-10 pr-9 py-2.5 rounded-full border border-[#E2CEB9] bg-white shadow-xs focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-700"
                    aria-label="Clear search"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-gray-400 font-medium">Quick find:</span>
                {['Frames', 'Resin', 'Bookmark', 'Tote Bag', 'Mug', 'Coaster', 'Nameplate', 'Hamper'].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      setActiveCategory('all');
                      setSearchQuery(tag);
                    }}
                    className="px-2 py-0.5 rounded-full bg-[#FAF3E0] hover:bg-[#E2CEB9]/60 text-[#1B2B4C] font-medium transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Category Pills Bar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {[
              { id: 'all', label: 'All Handcrafted Art' },
              { id: 'magnets', label: '🧲 Fridge Magnets' },
              { id: 'keychains', label: '🔑 Painted Keychains' },
              { id: 'paintings', label: '🎨 Original Canvas Paintings' },
              { id: 'frames', label: '🖼️ Frames' },
              { id: 'gifts', label: '🎁 Gift Sets & Boxes' },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#1B2B4C] text-white shadow-sm'
                    : 'bg-[#FAF3E0]/70 text-[#2B2B2B] hover:bg-[#FAF3E0] border border-[#E2CEB9]/40'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center bg-[#FAF3E0]/40 rounded-3xl border border-[#FAF3E0] space-y-2">
              <p className="font-bold text-base text-[#1B2B4C]">No artworks found</p>
              <p className="text-xs text-gray-500">Try searching for a different keyword or category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onQuickView={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          )}

        </section>

        {/* 5. Custom Art Studio Builder */}
        <CustomArtBuilder onAddToCart={handleAddToCart} />

        {/* 6. Customer Reviews & Photo Gallery */}
        <ReviewsSection />

      </main>

      {/* 7. Footer */}
      <Footer
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onOpenCustomBuilder={() => {
          const el = document.getElementById('custom-builder');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenOrderTracker={() => setIsOrderTrackerOpen(true)}
      />

      {/* Modals & Slide-overs */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        items={cartItems}
        onOrderPlaced={handleOrderPlaced}
      />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <OrderTracker
        isOpen={isOrderTrackerOpen}
        onClose={() => setIsOrderTrackerOpen(false)}
        orders={orders}
      />

      {/* 8. Floating WhatsApp Chat Widget */}
      <WhatsAppFloatingButton />

    </div>
  );
}
