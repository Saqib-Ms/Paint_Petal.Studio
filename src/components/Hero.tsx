import React from 'react';
import { Heart, Sparkles, Gift, Palette, MessageCircle, AlertCircle, ShieldCheck } from 'lucide-react';
import bannerImg from '../assets/images/paint_petal_banner_1784807973146.jpg';

interface HeroProps {
  onExploreClick: () => void;
  onCustomClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onCustomClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF3E0] via-[#FFFDF9] to-[#FFFDF9] pb-8 pt-6 sm:py-12 border-b border-[#FAF3E0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            
            {/* Studio Tagline */}
            <div className="inline-flex items-center gap-2 bg-[#FFFDF9] px-4 py-1.5 rounded-full border border-[#C86D82]/30 shadow-xs">
              <Sparkles className="w-4 h-4 text-[#C86D82]" />
              <span className="font-caveat text-xl sm:text-2xl text-[#C86D82] font-semibold">
                Painted with Passion • Made with Love
              </span>
            </div>

            {/* Title */}
            <h1 className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1B2B4C] leading-tight">
              Paint Petal Studio
            </h1>

            {/* Subtitle */}
            <p className="text-xs sm:text-sm font-bold text-[#5B7051] tracking-[0.25em] uppercase">
              Created For You • 100% Handcrafted Art
            </p>

            <p className="text-sm sm:text-base text-gray-700 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Every fridge magnet, painted keychain, and mini easel canvas is individually hand-painted with fine brush strokes, rich pigments, and protective varnish glaze. Perfect for home decor and thoughtful gifting.
            </p>

            {/* Pill Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
              <span className="bg-white/90 border border-[#C86D82]/20 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#1B2B4C] shadow-xs flex items-center gap-1.5">
                🌸 100% Handmade
              </span>
              <span className="bg-white/90 border border-[#C86D82]/20 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#1B2B4C] shadow-xs flex items-center gap-1.5">
                ✨ Thoughtful & Unique
              </span>
              <span className="bg-white/90 border border-[#C86D82]/20 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#1B2B4C] shadow-xs flex items-center gap-1.5">
                🎁 Perfect for Gifting
              </span>
              <span className="bg-white/90 border border-[#C86D82]/20 px-3.5 py-1.5 rounded-full text-xs font-medium text-[#1B2B4C] shadow-xs flex items-center gap-1.5">
                🚚 Safe Pan-India Delivery
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-3">
              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto px-7 py-3 rounded-full bg-[#1B2B4C] text-white font-semibold text-sm hover:bg-[#2A3E66] transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2"
              >
                <span>Browse Collection</span>
              </button>

              <button
                onClick={onCustomClick}
                className="w-full sm:w-auto px-7 py-3 rounded-full bg-white text-[#C86D82] border-2 border-[#C86D82] font-semibold text-sm hover:bg-[#C86D82] hover:text-white transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <Palette className="w-4 h-4" />
                <span>Build Custom Order</span>
              </button>

              <a
                href="https://wa.me/919769645983?text=Hi%20Paint%20Petal%20Studio!%20I%20would%20like%20to%20place%20an%20order%20for%20Paint%20Petal%20Studio."
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order via WhatsApp</span>
              </a>
            </div>

            {/* Crucial Order & Payment Warning Box - Natural Tones Theme */}
            <div className="bg-white border-2 border-dashed border-[#C86D82] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between shadow-xs gap-4 mt-4 text-left">
              <div className="flex items-center gap-3.5">
                <div className="bg-[#C86D82] text-white p-3 rounded-full shrink-0 shadow-xs">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-[#1B2B4C] text-sm sm:text-base">Confirmation Required</p>
                  <p className="text-xs sm:text-sm text-[#5B7051] mt-0.5">
                    After ordering, please confirm via WhatsApp at <strong className="text-[#1B2B4C]">+91 97696 45983</strong>
                  </p>
                </div>
              </div>
              <div className="bg-[#FFF0F3] border border-[#C86D82]/30 px-4 py-2 rounded-xl text-center shrink-0 w-full sm:w-auto">
                <p className="text-[10px] uppercase tracking-widest text-[#C86D82] font-bold">Payment Notice</p>
                <p className="text-xs font-bold text-[#1B2B4C]">Do NOT send GPay to this number directly</p>
              </div>
            </div>

          </div>

          {/* Right Visual Image Banner Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-xl group">
              <img
                src={bannerImg}
                alt="Paint Petal Studio Handmade Creations Banner"
                className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3 shadow-lg border border-[#FAF3E0]">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                    <span className="font-bold text-[#1B2B4C]">Studio Open for Orders</span>
                  </div>
                  <span className="text-[#C86D82] font-semibold">100% Handcrafted Art</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
