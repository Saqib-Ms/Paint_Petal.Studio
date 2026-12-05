import React, { useState } from 'react';
import { AlertTriangle, MessageCircle, X } from 'lucide-react';

export const NoticeBanner: React.FC = () => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="bg-gradient-to-r from-[#1B2B4C] via-[#2A3E66] to-[#1B2B4C] text-white px-4 py-2.5 text-xs sm:text-sm border-b border-[#C86D82]/30 shadow-sm relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        <div className="flex items-center gap-2 flex-wrap justify-center md:justify-start">
          <span className="bg-[#C86D82] text-white px-2 py-0.5 rounded-full text-[11px] font-semibold tracking-wide uppercase flex items-center gap-1 animate-pulse">
            <AlertTriangle className="w-3 h-3" /> Mandatory Order Step
          </span>
          <span className="font-medium text-[#FAF3E0]">
            Right after placing your order on the website, you MUST confirm it on WhatsApp at{' '}
            <a
              href="https://wa.me/919769645983?text=Hi%20Paint%20Petal%20Studio!%20I%20have%20a%20question%20about%20confirming%20my%20order."
              target="_blank"
              rel="noreferrer"
              className="underline font-bold text-emerald-300 hover:text-emerald-200 transition-colors inline-flex items-center gap-0.5 ml-0.5"
            >
              <MessageCircle className="w-3.5 h-3.5 inline" /> +91 97696 45983
            </a>
          </span>
        </div>

        <div className="flex items-center gap-2 text-[11px] sm:text-xs bg-rose-950/60 border border-rose-400/40 text-rose-100 px-3 py-1 rounded-full font-medium">
          <span>❌ <strong>DO NOT send Google Pay (GPay)</strong> directly to this number! Payment instructions will be shared via WhatsApp.</span>
        </div>

        <button
          onClick={() => setDismissed(true)}
          className="text-slate-300 hover:text-white transition-colors p-1 rounded-full hover:bg-white/10 hidden md:block"
          aria-label="Dismiss notice"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
