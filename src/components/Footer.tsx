import React from 'react';
import { Heart, MessageCircle, ShieldAlert, Instagram } from 'lucide-react';
import logoImg from '../assets/images/paint_petal_logo_1784807957623.jpg';

interface FooterProps {
  onSelectCategory: (cat: any) => void;
  onOpenCustomBuilder: () => void;
  onOpenOrderTracker: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onOpenCustomBuilder,
  onOpenOrderTracker,
}) => {
  return (
    <footer className="bg-[#1B2B4C] text-white pt-12 pb-8 rounded-t-[40px] mt-12 border-t-2 border-[#FAF3E0]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="Paint Petal Studio Logo"
                className="w-12 h-12 rounded-full border-2 border-[#C86D82]/50 object-cover"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-caveat text-3xl font-bold text-[#FAF3E0] leading-none">
                  Paint<span className="text-[#C86D82]">Petal</span> Studio
                </h3>
                <span className="text-[11px] text-[#5B7051] font-semibold uppercase tracking-widest block mt-0.5">
                  Handmade with Love • Created For You
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed max-w-sm">
              Specializing in custom hand-painted fridge magnets, scenic keychains, original mini canvas paintings with easel stands, and personalized gift boxes.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-playfair font-bold text-sm text-[#FAF3E0] uppercase tracking-wider">
              Handcrafted Collections
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('magnets');
                    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#C86D82] transition-colors"
                >
                  🧲 Custom Fridge Magnets
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('keychains');
                    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#C86D82] transition-colors"
                >
                  🔑 Hand-painted Keychains
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('paintings');
                    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#C86D82] transition-colors"
                >
                  🎨 Original Mini Canvas Paintings
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    onSelectCategory('frames');
                    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-[#C86D82] transition-colors"
                >
                  🖼️ Custom Wall Frames
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCustomBuilder}
                  className="hover:text-[#C86D82] transition-colors font-semibold text-[#FAF3E0]"
                >
                  ✨ Build Custom Commission
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenOrderTracker}
                  className="hover:text-[#C86D82] transition-colors"
                >
                  📦 Track Studio Order
                </button>
              </li>
            </ul>
          </div>

          {/* Direct WhatsApp & Payment Notice */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-playfair font-bold text-sm text-[#FAF3E0] uppercase tracking-wider">
              Order & Payment Instructions
            </h4>

            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-100 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Order Confirmation:</span>
                </div>
                <p className="text-[11px] text-emerald-200/90 leading-relaxed">
                  After submitting your order on the website, confirm your order details on WhatsApp at{' '}
                  <a href="tel:9769645983" className="underline font-bold text-white">+91 97696 45983</a>.
                </p>
              </div>

              <a
                href="https://www.instagram.com/paint.petal.studio/"
                target="_blank"
                rel="noreferrer"
                className="block p-3 rounded-2xl bg-pink-950/60 hover:bg-pink-950/90 border border-pink-400/40 text-pink-100 space-y-1 transition-colors"
              >
                <div className="flex items-center gap-1.5 font-bold text-pink-300">
                  <Instagram className="w-4 h-4 text-pink-400" />
                  <span>Contact Us on Instagram:</span>
                </div>
                <p className="text-[11px] text-pink-100/90 leading-relaxed">
                  Tap to open our official Instagram page:{' '}
                  <span className="underline font-bold text-white">@paint.petal.studio</span>
                </p>
              </a>

              {/* High prominence GPay Warning */}
              <div className="p-3 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-rose-100 space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-rose-300">
                  <ShieldAlert className="w-4 h-4 text-rose-400" />
                  <span>CRITICAL PAYMENT WARNING:</span>
                </div>
                <p className="text-[11px] text-rose-200/90 leading-relaxed">
                  Please <strong>DO NOT send Google Pay (GPay) payments</strong> directly to +91 97696 45983 without prior chat. Payment details are provided via WhatsApp.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between gap-2 pt-2">
          <p>&copy; {new Date().getFullYear()} Paint Petal Studio. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Handcrafted with <Heart className="w-3.5 h-3.5 fill-[#C86D82] text-[#C86D82]" /> for art lovers everywhere.
          </p>
        </div>

      </div>
    </footer>
  );
};
