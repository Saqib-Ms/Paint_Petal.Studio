import React, { useState } from 'react';
import { Product } from '../types';
import { X, Star, ShoppingBag, Palette, ShieldCheck, Heart, MessageCircle } from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, customText?: string) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
}) => {
  if (!product) return null;

  const [customText, setCustomText] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      onAddToCart(product, customText.trim() ? customText : undefined);
    }
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl border border-[#FAF3E0] relative flex flex-col md:flex-row max-h-[90vh]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/80 hover:bg-white text-[#1B2B4C] flex items-center justify-center shadow-md transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Image View */}
        <div className="md:w-1/2 relative bg-[#FAF3E0]/50 flex items-center justify-center p-6">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-auto max-h-[350px] object-contain rounded-2xl shadow-md"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-[#1B2B4C] text-white text-[11px] font-semibold px-3 py-1 rounded-full uppercase">
            {product.category === 'paintings'
              ? 'Painting'
              : product.category === 'frames'
              ? 'Frames'
              : product.category}
          </div>
        </div>

        {/* Right Info View */}
        <div className="md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between space-y-4">
          <div>
            <div className="flex items-center gap-2 mb-1 text-amber-500 text-xs">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span className="font-bold">{product.rating}</span>
              <span className="text-gray-400 font-normal">({product.reviewsCount} studio reviews)</span>
            </div>

            <h2 className="font-playfair text-2xl font-bold text-[#1B2B4C]">
              {product.title}
            </h2>

            <div className="mt-2 text-2xl font-extrabold text-[#C86D82]">
              ₹{product.price}
              <span className="text-xs text-gray-400 font-normal ml-2">Inclusive of all taxes</span>
            </div>

            <p className="text-xs sm:text-sm text-gray-600 mt-3 leading-relaxed">
              {product.description}
            </p>

            {/* Specifications */}
            <div className="mt-4 p-3 rounded-xl bg-[#FAF3E0]/70 text-xs text-[#2B2B2B] space-y-1">
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Dimensions:</span>
                <span className="font-semibold text-right">{product.dimensions}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">Material:</span>
                <span className="font-semibold text-right">
                  {product.category === 'frames'
                    ? '20 assorted custom wall frames + home wall decor'
                    : 'Artist grade acrylics + protective varnish'}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-gray-500">
                  {product.category === 'frames' ? 'Photo Upload:' : 'Crafting Time:'}
                </span>
                <span className="font-semibold text-emerald-700 text-right">
                  {product.category === 'frames'
                    ? 'Send ONLY in WhatsApp chat (+91 97696 45983)'
                    : '1-2 days hand painting'}
                </span>
              </div>
            </div>

            {product.category === 'frames' && (
              <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 leading-relaxed">
                <strong>📸 Custom Photo Instructions:</strong> Send your personal photos for all 20 assorted-size wall frames{' '}
                <strong>exclusively in WhatsApp chat on +91 97696 45983</strong> (nowhere else). Our team will also visit your home to decorate your wall with all 20 frames!
              </div>
            )}

            {/* Customization input */}
            {product.customizable && (
              <div className="mt-4 space-y-1.5">
                <label className="text-xs font-semibold text-[#1B2B4C] flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-[#C86D82]" />
                  <span>Custom Letter / Initial / Dedicated Name:</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Initial 'M' or 'Aarav & Meera'"
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  className="w-full text-xs px-3 py-2 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                />
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="space-y-2 pt-3 border-t border-[#FAF3E0]">
            <div className="flex items-center gap-3">
              <div className="flex items-center border border-[#E2CEB9] rounded-full bg-white">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-1 text-sm font-bold text-gray-600 hover:text-[#C86D82]"
                >
                  -
                </button>
                <span className="px-3 text-xs font-bold text-[#1B2B4C]">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-1 text-sm font-bold text-gray-600 hover:text-[#C86D82]"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={added}
                className="flex-1 py-2.5 px-4 rounded-full bg-[#1B2B4C] text-white font-semibold text-xs hover:bg-[#C86D82] transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{added ? 'Added to Cart!' : `Add to Cart • ₹${product.price * quantity}`}</span>
              </button>
            </div>

            <a
              href={`https://wa.me/919769645983?text=Hi%20Paint%20Petal%20Studio!%20I%20am%20interested%20in%20ordering%20${encodeURIComponent(product.title)}.`}
              target="_blank"
              rel="noreferrer"
              className="w-full py-2 px-4 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-semibold hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />
              <span>Inquire directly on WhatsApp (+91 97696 45983)</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
};
