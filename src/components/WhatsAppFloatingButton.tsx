import React, { useState } from 'react';
import { MessageCircle, X, ShieldAlert, CheckCircle2, Instagram } from 'lucide-react';

export const WhatsAppFloatingButton: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      
      {/* Popover Menu */}
      {open && (
        <div className="bg-[#FFFDF9] rounded-3xl p-5 shadow-2xl border-2 border-emerald-400 max-w-xs w-full animate-fadeIn space-y-3">
          <div className="flex items-center justify-between border-b border-[#FAF3E0] pb-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold text-xs text-[#1B2B4C]">Paint Petal Studio Chat</span>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-gray-400 hover:text-gray-700"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-gray-600 leading-relaxed">
            Directly connect with <strong>Paint Petal Studio</strong> on WhatsApp:
          </p>

          <div className="space-y-1.5">
            <a
              href="https://wa.me/919769645983?text=Hi%20Paint%20Petal%20Studio!%20I%20want%20to%20confirm%20my%20recent%20order."
              target="_blank"
              rel="noreferrer"
              className="w-full text-left p-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-semibold flex items-center gap-2 transition-colors border border-emerald-200"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Confirm Recent Order</span>
            </a>

            <a
              href="https://wa.me/919769645983?text=Hi!%20I%20want%20to%20inquire%20about%20a%20custom%20gift%20commission."
              target="_blank"
              rel="noreferrer"
              className="w-full text-left p-2.5 rounded-xl bg-[#FAF3E0] hover:bg-[#E2CEB9]/50 text-[#1B2B4C] text-xs font-semibold flex items-center gap-2 transition-colors border border-[#E2CEB9]"
            >
              <MessageCircle className="w-4 h-4 text-[#C86D82] shrink-0" />
              <span>Inquire Custom Art Gift</span>
            </a>

            <a
              href="https://www.instagram.com/paint.petal.studio/"
              target="_blank"
              rel="noreferrer"
              className="w-full text-left p-2.5 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-900 text-xs font-semibold flex items-center gap-2 transition-colors border border-pink-200"
            >
              <Instagram className="w-4 h-4 text-pink-600 shrink-0" />
              <span>Instagram: @paint.petal.studio</span>
            </a>
          </div>

          {/* Important GPay Warning inside Popover */}
          <div className="bg-rose-50 border border-rose-300 rounded-xl p-2.5 text-[11px] text-rose-950 flex items-start gap-1.5">
            <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-rose-900">❌ DO NOT send GPay to this number!</p>
              <p className="text-[10px] text-rose-900/90 leading-tight mt-0.5">
                Payment details are sent individually via chat after order verification.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        onClick={() => setOpen(!open)}
        className="px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm shadow-xl flex items-center gap-2 transition-all transform hover:scale-105 border-2 border-white"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle className="w-5 h-5 fill-white text-emerald-600" />
        <span>Chat & Confirm Order (+91 97696 45983)</span>
      </button>

    </div>
  );
};
