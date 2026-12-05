import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Palette, MessageCircle, Package, Instagram } from 'lucide-react';
import logoImg from '../assets/images/paint_petal_logo_1784807957623.jpg';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenOrderTracker: () => void;
  onOpenCustomBuilder: () => void;
  activeCategory: string;
  onSelectCategory: (cat: any) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenOrderTracker,
  onOpenCustomBuilder,
  activeCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const navLinks = [
    { label: 'All Creations', category: 'all' },
    { label: 'Fridge Magnets', category: 'magnets' },
    { label: 'Painted Keychains', category: 'keychains' },
    { label: 'Original Paintings', category: 'paintings' },
    { label: 'Frames', category: 'frames' },
    { label: 'Custom Gifts', category: 'gifts' },
  ];

  const handleHeaderSearchChange = (value: string) => {
    onSearchChange(value);
    if (value.trim().length > 0 && activeCategory !== 'all') {
      onSelectCategory('all');
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const el = document.getElementById('catalog-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-b border-[#FAF3E0] shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="relative w-11 h-11 sm:w-13 sm:h-13 rounded-full overflow-hidden border-2 border-[#C86D82]/40 shadow-sm transition-transform group-hover:scale-105">
                <img
                  src={logoImg}
                  alt="Paint Petal Studio Logo"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-caveat text-2xl sm:text-3xl font-bold text-[#1B2B4C] leading-none tracking-tight">
                  Paint<span className="text-[#C86D82]">Petal</span> Studio
                </span>
                <span className="text-[10px] sm:text-[11px] font-medium text-[#5B7051] tracking-widest uppercase">
                  Handmade with Love
                </span>
              </div>
            </a>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#FAF3E0]/70 p-1 rounded-full border border-[#E2CEB9]/50">
            {navLinks.map((link) => (
              <button
                key={link.category}
                onClick={() => {
                  onSelectCategory(link.category);
                  const el = document.getElementById('catalog-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === link.category
                    ? 'bg-[#1B2B4C] text-white shadow-sm'
                    : 'text-[#2B2B2B] hover:text-[#C86D82] hover:bg-white/60'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            
            {/* Product Search Toggle */}
            <button
              onClick={() => setSearchOpen((prev) => !prev)}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                searchOpen || searchQuery
                  ? 'bg-[#FAF3E0] text-[#C86D82] border-[#E2CEB9]'
                  : 'text-[#1B2B4C] border-transparent hover:bg-[#FAF3E0] hover:border-[#E2CEB9]'
              }`}
              title="Search Products"
              aria-label="Search Products"
            >
              <Search className="w-4 h-4 text-[#C86D82]" />
              <span className="hidden sm:inline">Search</span>
            </button>

            {/* Custom Commission Button */}
            <button
              onClick={onOpenCustomBuilder}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-[#C86D82] to-[#B25A6F] text-white text-xs font-semibold shadow-sm hover:shadow-md hover:opacity-95 transition-all"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Custom Art</span>
            </button>

            {/* Order Status Lookup */}
            <button
              onClick={onOpenOrderTracker}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium text-[#1B2B4C] hover:bg-[#FAF3E0] transition-colors border border-transparent hover:border-[#E2CEB9]"
              title="Track Order Status"
              aria-label="Track Order Status"
            >
              <Package className="w-4 h-4 text-[#5B7051]" />
              <span className="hidden sm:inline">Track Order</span>
            </button>

            {/* Direct WhatsApp Call/Chat */}
            <a
              href="https://wa.me/919769645983?text=Hi%20Paint%20Petal%20Studio!%20I%20want%20to%20inquire%20about%20Paint%20Petal%20Studio."
              target="_blank"
              rel="noreferrer"
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>WhatsApp Us</span>
            </a>

            {/* Direct Instagram Profile */}
            <a
              href="https://www.instagram.com/paint.petal.studio/"
              target="_blank"
              rel="noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-50 text-pink-800 border border-pink-200 text-xs font-semibold hover:bg-pink-100 transition-colors"
              title="Follow or DM @paint.petal.studio on Instagram"
            >
              <Instagram className="w-3.5 h-3.5 text-pink-600" />
              <span className="hidden xl:inline">@paint.petal.studio</span>
            </a>

            {/* Shopping Cart Trigger */}
            <button
              onClick={onOpenCart}
              className="relative p-2 rounded-full text-[#1B2B4C] hover:bg-[#FAF3E0] transition-colors"
              aria-label="Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C86D82] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg lg:hidden text-[#1B2B4C] hover:bg-[#FAF3E0]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Expandable Product Search Bar */}
        {searchOpen && (
          <form onSubmit={handleSearchSubmit} className="mt-3 pt-3 border-t border-[#FAF3E0] flex items-center gap-2 animate-fadeIn">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#C86D82] absolute left-3.5 top-2.5" />
              <input
                type="text"
                autoFocus
                placeholder="Search resin keychains, bookmarks, tote bags, mugs, nameplates..."
                value={searchQuery}
                onChange={(e) => handleHeaderSearchChange(e.target.value)}
                className="w-full text-xs sm:text-sm pl-10 pr-9 py-2 rounded-full border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-3 top-2 text-gray-400 hover:text-gray-700"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-[#1B2B4C] text-white text-xs font-semibold hover:bg-[#C86D82] transition-colors shrink-0"
            >
              Find Art
            </button>
          </form>
        )}

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-3 pt-3 border-t border-[#FAF3E0] flex flex-col gap-2 pb-2 animate-fadeIn">
            <div className="grid grid-cols-2 gap-2 mb-2">
              <button
                onClick={() => {
                  onOpenCustomBuilder();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-[#C86D82] text-white text-xs font-semibold"
              >
                <Palette className="w-3.5 h-3.5" />
                <span>Build Custom Art</span>
              </button>
              <a
                href="https://wa.me/919769645983"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <a
              href="https://www.instagram.com/paint.petal.studio/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-semibold mb-1"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>Instagram: @paint.petal.studio</span>
            </a>

            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.category}
                  onClick={() => {
                    onSelectCategory(link.category);
                    setMobileMenuOpen(false);
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-3 py-2 rounded-lg text-left text-sm font-medium transition-colors ${
                    activeCategory === link.category
                      ? 'bg-[#1B2B4C] text-white font-semibold'
                      : 'text-[#2B2B2B] hover:bg-[#FAF3E0]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
