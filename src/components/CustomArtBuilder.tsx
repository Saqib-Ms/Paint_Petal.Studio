import React, { useState } from 'react';
import { Palette, Sparkles, Check, Send, ShoppingBag, Heart, Image as ImageIcon } from 'lucide-react';
import { Product } from '../types';

interface CustomArtBuilderProps {
  onAddToCart: (customProduct: Product, customText?: string) => void;
}

export const CustomArtBuilder: React.FC<CustomArtBuilderProps> = ({ onAddToCart }) => {
  const [artType, setArtType] = useState<'magnet' | 'keychain' | 'easel' | 'gift'>('magnet');
  const [shape, setShape] = useState<'round' | 'square' | 'arch' | 'canvas'>('round');
  const [themeStyle, setThemeStyle] = useState<'floral' | 'sunset' | 'cottage' | 'starry' | 'initial'>('floral');
  const [customText, setCustomText] = useState('Paint Petal');
  const [customNote, setCustomNote] = useState('');
  const [added, setAdded] = useState(false);

  const artTypePrices = {
    magnet: 299,
    keychain: 219,
    easel: 699,
    gift: 999,
  };

  const currentPrice = artTypePrices[artType];

  const handleAddCustomToCart = () => {
    const customProduct: Product = {
      id: `custom-${Date.now()}`,
      title: `Custom ${artType.toUpperCase()} (${shape.toUpperCase()} - ${themeStyle.toUpperCase()})`,
      category: artType === 'magnet' ? 'magnets' : artType === 'keychain' ? 'keychains' : artType === 'easel' ? 'paintings' : 'gifts',
      price: currentPrice,
      description: `Handcrafted custom art piece featuring '${customText}' with ${themeStyle} motif. Notes: ${customNote || 'Standard custom styling'}`,
      image: themeStyle === 'floral'
        ? 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=800&q=80'
        : themeStyle === 'sunset'
        ? 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80'
        : themeStyle === 'cottage'
        ? 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80'
        : 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
      dimensions: artType === 'easel' ? '4x4 inch canvas with easel' : '2.5 inch diameter',
      rating: 5.0,
      reviewsCount: 1,
      customizable: true,
    };

    onAddToCart(customProduct, `Text: "${customText}" | Shape: ${shape} | Note: ${customNote}`);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const getWhatsAppCustomLink = () => {
    const msg = `Hi Paint Petal Studio! I want a custom art order from Paint Petal Studio:\n- Art Type: ${artType.toUpperCase()}\n- Shape: ${shape}\n- Theme: ${themeStyle}\n- Text/Initials: "${customText}"\n- Special Notes: ${customNote || 'None'}\n- Estimated Price: ₹${currentPrice}`;
    return `https://wa.me/919769645983?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section id="custom-builder" className="py-12 bg-gradient-to-b from-[#FFFDF9] via-[#FAF3E0]/40 to-[#FFFDF9] border-t border-b border-[#FAF3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C86D82]/10 text-[#C86D82] text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Studio Custom Commission</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-extrabold text-[#1B2B4C]">
            Design Your Own Handcrafted Art
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Personalize names, initials, scenic backgrounds, and color palettes. Our studio artist will hand-paint your vision with love.
          </p>
        </div>

        {/* Studio Builder Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-[#FAF3E0] shadow-md space-y-6">
            
            {/* Step 1: Art Type */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#1B2B4C] block mb-2">
                1. Select Art Format
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'magnet', label: 'Fridge Magnet', price: '₹299' },
                  { id: 'keychain', label: 'Painted Keychain', price: '₹219' },
                  { id: 'easel', label: 'Mini Canvas Easel', price: '₹699' },
                  { id: 'gift', label: 'Custom Gift Set', price: '₹999' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setArtType(item.id as any)}
                    className={`p-3 rounded-2xl border text-center transition-all ${
                      artType === item.id
                        ? 'border-[#C86D82] bg-[#FAF3E0]/80 text-[#1B2B4C] font-bold shadow-xs'
                        : 'border-[#E2CEB9]/60 text-gray-600 hover:border-[#C86D82]'
                    }`}
                  >
                    <div className="text-xs sm:text-sm">{item.label}</div>
                    <div className="text-[11px] font-extrabold text-[#C86D82] mt-0.5">{item.price}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Theme Style */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#1B2B4C] block mb-2">
                2. Choose Artistic Theme
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {[
                  { id: 'floral', label: '🌸 Dust Rose Floral' },
                  { id: 'sunset', label: '🌅 Ocean Sunset' },
                  { id: 'cottage', label: '🏡 Cozy Cottage' },
                  { id: 'starry', label: '🌙 Starry Night' },
                  { id: 'initial', label: '✨ Monogram Initial' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setThemeStyle(item.id as any)}
                    className={`p-2.5 rounded-xl border text-xs font-medium transition-all ${
                      themeStyle === item.id
                        ? 'border-[#1B2B4C] bg-[#1B2B4C] text-white shadow-xs'
                        : 'border-[#E2CEB9]/60 text-gray-700 hover:bg-[#FAF3E0]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Text / Name */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#1B2B4C] block mb-2">
                3. Add Custom Name / Monogram / Date
              </label>
              <input
                type="text"
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                maxLength={30}
                placeholder="e.g. Forever & Always 2026"
                className="w-full text-sm px-4 py-2.5 rounded-2xl border border-[#E2CEB9] bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
              />
            </div>

            {/* Step 4: Special Request Notes */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-[#1B2B4C] block mb-2">
                4. Special Notes / Color Preferences (Optional)
              </label>
              <textarea
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                rows={2}
                placeholder="e.g. Please use soft sage green background with gold leaf accents"
                className="w-full text-xs px-4 py-2.5 rounded-2xl border border-[#E2CEB9] bg-[#FFFDF9] focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
              />
            </div>

          </div>

          {/* Real-time Preview Column */}
          <div className="lg:col-span-5 bg-[#FAF3E0]/70 p-6 sm:p-8 rounded-3xl border border-[#E2CEB9] shadow-md flex flex-col justify-between space-y-6">
            
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-wider text-[#5B7051]">
                  Live Studio Preview
                </span>
                <span className="text-xs bg-[#C86D82] text-white font-bold px-2.5 py-0.5 rounded-full">
                  Hand-painted Artwork
                </span>
              </div>

              {/* Visual Card Mockup */}
              <div className="relative bg-white rounded-3xl p-6 shadow-lg border-2 border-dashed border-[#C86D82]/40 text-center space-y-4">
                
                {/* Artwork Mock Shape */}
                <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-tr from-[#FFFDF9] via-[#FAF3E0] to-[#E2CEB9] border-4 border-white shadow-md flex items-center justify-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#C86D82]/10 to-transparent" />
                  
                  <div className="relative z-10 px-2">
                    <span className="font-caveat text-xl font-extrabold text-[#1B2B4C] block">
                      {customText || 'Your Art'}
                    </span>
                    <span className="text-[10px] text-[#5B7051] font-semibold block uppercase tracking-widest mt-1">
                      {themeStyle}
                    </span>
                  </div>
                </div>

                <div>
                  <h3 className="font-playfair font-bold text-lg text-[#1B2B4C]">
                    Custom {artType.toUpperCase()} Piece
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Theme: {themeStyle} • Dedicated Text: "{customText}"
                  </p>
                </div>

                <div className="pt-2 border-t border-[#FAF3E0] flex items-center justify-center gap-2">
                  <span className="text-xs text-gray-500">Estimated Price:</span>
                  <span className="text-xl font-extrabold text-[#C86D82]">₹{currentPrice}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-2.5">
              <button
                onClick={handleAddCustomToCart}
                disabled={added}
                className="w-full py-3 px-6 rounded-full bg-[#1B2B4C] text-white font-semibold text-xs hover:bg-[#C86D82] transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>{added ? 'Custom Art Added to Cart!' : 'Add Custom Art to Cart'}</span>
              </button>

              <a
                href={getWhatsAppCustomLink()}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 px-6 rounded-full bg-emerald-600 text-white font-semibold text-xs hover:bg-emerald-700 transition-colors shadow-xs flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Inquire directly on WhatsApp (+91 97696 45983)</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
