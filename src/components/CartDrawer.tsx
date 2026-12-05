import React from 'react';
import { CartItem } from '../types';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, AlertTriangle, ShieldCheck } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-fadeIn">
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FFFDF9] shadow-2xl border-l border-[#FAF3E0] flex flex-col justify-between">
          
          {/* Cart Header */}
          <div className="p-5 bg-[#FAF3E0]/80 border-b border-[#E2CEB9]/60 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#1B2B4C]" />
              <h2 className="font-playfair text-xl font-bold text-[#1B2B4C]">Your Studio Cart</h2>
              <span className="bg-[#C86D82] text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {items.reduce((acc, i) => acc + i.quantity, 0)}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-full text-gray-500 hover:text-gray-800 hover:bg-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            
            {/* High Priority Order Notice */}
            <div className="bg-amber-50 border-l-4 border-amber-500 rounded-r-xl p-3 text-xs text-amber-900 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>Crucial Order Confirmation Notice</span>
              </div>
              <p className="text-[11px] text-amber-900/90 leading-relaxed">
                After placing this order, confirm details on WhatsApp (+91 97696 45983).<br />
                <strong className="text-rose-700">❌ DO NOT send GPay to this number directly.</strong>
              </p>
            </div>

            {items.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#FAF3E0] flex items-center justify-center text-gray-400">
                  <ShoppingBag className="w-8 h-8 text-[#C86D82]" />
                </div>
                <h3 className="font-playfair font-bold text-lg text-[#1B2B4C]">Your cart is empty</h3>
                <p className="text-xs text-gray-500 max-w-xs mx-auto">
                  Explore our handcrafted magnets, keychains, and paintings to add beauty to your home.
                </p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white p-3.5 rounded-2xl border border-[#FAF3E0] shadow-xs flex gap-3 items-center"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-16 h-16 object-cover rounded-xl shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="font-playfair font-bold text-sm text-[#1B2B4C] truncate">
                      {item.product.title}
                    </h4>
                    
                    {item.customText && (
                      <span className="text-[10px] bg-[#FAF3E0] text-[#5B7051] px-2 py-0.5 rounded-full font-medium inline-block mt-0.5 truncate max-w-full">
                        Custom: {item.customText}
                      </span>
                    )}

                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs font-extrabold text-[#C86D82]">
                        ₹{item.product.price * item.quantity}
                      </span>

                      {/* Quantity buttons */}
                      <div className="flex items-center border border-[#E2CEB9] rounded-full bg-[#FFFDF9] px-1">
                        <button
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          className="p-1 text-gray-500 hover:text-[#C86D82]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2 text-xs font-bold text-[#1B2B4C]">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          className="p-1 text-gray-500 hover:text-[#C86D82]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1.5 text-gray-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Cart Footer */}
          {items.length > 0 && (
            <div className="p-5 bg-white border-t border-[#FAF3E0] space-y-3">
              <div className="space-y-1.5 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1B2B4C]">₹{total}</span>
                </div>
                <div className="flex justify-between">
                  <span>Packaging & Shipping</span>
                  <span className="font-semibold text-emerald-700">FREE Pan-India</span>
                </div>
                <div className="flex justify-between text-sm font-bold text-[#1B2B4C] pt-2 border-t border-[#FAF3E0]">
                  <span>Total Amount</span>
                  <span className="text-base text-[#C86D82]">₹{total}</span>
                </div>
              </div>

              <button
                onClick={onProceedToCheckout}
                className="w-full py-3 px-6 rounded-full bg-[#1B2B4C] text-white font-semibold text-xs hover:bg-[#C86D82] transition-colors shadow-md flex items-center justify-center gap-2"
              >
                <span>Proceed to Order Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
