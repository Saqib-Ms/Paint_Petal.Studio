import React, { useState } from 'react';
import { Product } from '../types';
import { Star, ShoppingBag, Eye, Palette, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, customText?: string) => void;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onQuickView,
}) => {
  const [added, setAdded] = useState(false);
  const [customInput, setCustomInput] = useState('');
  const [showCustomField, setShowCustomField] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, customInput.trim() ? customInput : undefined);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-[#FAF3E0] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group relative">
      
      {/* Product Image Container */}
      <div className="relative aspect-4/3 overflow-hidden bg-[#FAF3E0]/40">
        {product.image.startsWith('/assets/') ? (
          <>
            <img
              src={product.image}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover blur-md scale-110 opacity-45"
              referrerPolicy="no-referrer"
            />
            <img
              src={product.image}
              alt={product.title}
              className="relative z-0 w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108"
            referrerPolicy="no-referrer"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 items-start">
          {product.isBestSeller && (
            <span className="bg-[#C86D82] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
              ★ Best Seller
            </span>
          )}
          {product.isNew && (
            <span className="bg-[#5B7051] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
              New Arrival
            </span>
          )}
        </div>

        {/* Category Label Overlay */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-[#1B2B4C] text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-xs uppercase tracking-wider">
          {product.category === 'paintings'
            ? 'Painting'
            : product.category === 'frames'
            ? 'Frames'
            : product.category}
        </div>

        {/* Quick View Button */}
        <button
          onClick={() => onQuickView(product)}
          className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white font-medium text-xs bg-black/40 backdrop-blur-xs cursor-pointer"
        >
          <Eye className="w-4 h-4" />
          <span>Quick View</span>
        </button>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-1 text-amber-500 text-xs">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold">{product.rating}</span>
              <span className="text-gray-400 font-normal">({product.reviewsCount})</span>
            </div>
            <span className="text-[11px] text-[#5B7051] font-medium">{product.dimensions}</span>
          </div>

          <h3 className="font-playfair text-lg font-bold text-[#1B2B4C] line-clamp-1 group-hover:text-[#C86D82] transition-colors">
            {product.title}
          </h3>

          <p
            className={`text-xs text-gray-600 mt-1 leading-relaxed ${
              product.category === 'frames' ? 'line-clamp-4' : 'line-clamp-2'
            }`}
          >
            {product.description}
          </p>

          {product.category === 'frames' && (
            <div className="mt-2 p-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-900 font-medium leading-snug">
              📸 Share your custom photos <strong>ONLY</strong> in WhatsApp chat on{' '}
              <a
                href="https://wa.me/919769645983?text=Hi%20Paint%20Petal%20Studio!%20I%20want%20to%20share%20my%20custom%20photos%20for%20the%2020-Frame%20Wall%20Decor%20Set."
                target="_blank"
                rel="noreferrer"
                className="underline font-bold text-emerald-700"
              >
                +91 97696 45983
              </a>{' '}
              (nowhere else).
            </div>
          )}
        </div>

        {/* Custom Text Toggle for Keychains / Magnets */}
        {product.customizable && (
          <div className="pt-1">
            <button
              onClick={() => setShowCustomField(!showCustomField)}
              className="text-[11px] text-[#C86D82] font-semibold flex items-center gap-1 hover:underline"
            >
              <Palette className="w-3 h-3" />
              <span>{showCustomField ? 'Hide custom text' : '+ Add custom name / letter'}</span>
            </button>
            {showCustomField && (
              <input
                type="text"
                placeholder="e.g., Initial 'A' or 'Aarav & Meera'"
                value={customInput}
                onChange={(e) => setCustomInput(e.target.value)}
                className="mt-1.5 w-full text-xs px-2.5 py-1.5 rounded-lg border border-[#E2CEB9] bg-[#FFFDF9] focus:outline-none focus:ring-1 focus:ring-[#C86D82]"
              />
            )}
          </div>
        )}

        {/* Price and Cart Button */}
        <div className="pt-2 border-t border-[#FAF3E0] flex items-center justify-between gap-2">
          <div>
            <span className="text-xs text-gray-400 block font-normal">Price</span>
            <span className="text-lg font-extrabold text-[#1B2B4C]">₹{product.price}</span>
          </div>

          <button
            onClick={handleAdd}
            disabled={added}
            className={`px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs ${
              added
                ? 'bg-emerald-600 text-white'
                : 'bg-[#1B2B4C] text-white hover:bg-[#C86D82]'
            }`}
          >
            {added ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
