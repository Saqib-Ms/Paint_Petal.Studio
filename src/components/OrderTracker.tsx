import React, { useState } from 'react';
import { Order } from '../types';
import { Search, X, Package, CheckCircle2, MessageCircle, AlertCircle } from 'lucide-react';

interface OrderTrackerProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({
  isOpen,
  onClose,
  orders,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [foundOrder, setFoundOrder] = useState<Order | null>(null);
  const [searched, setSearched] = useState(false);

  if (!isOpen) return null;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = searchQuery.trim().replace(/^#/, '').toLowerCase();
    if (!query) return;

    const match = orders.find(
      (o) =>
        o.id.toLowerCase() === query ||
        o.phone.toLowerCase() === query ||
        o.customerName.toLowerCase().includes(query)
    );

    setFoundOrder(match || null);
    setSearched(true);
  };

  const statusSteps = [
    { title: 'Order Received', desc: 'Received in Paint Petal Studio' },
    { title: 'Hand-painting in Progress', desc: 'Brushwork & custom details by artist' },
    { title: 'Varnish & Curing', desc: 'Protective gloss glaze applied' },
    { title: 'Ready for Dispatch', desc: 'Gift packaged & ready to ship' },
    { title: 'Delivered', desc: 'Delivered to your doorstep' },
  ];

  const getStepIndex = (status: Order['status']) => {
    switch (status) {
      case 'Order Received':
        return 0;
      case 'Hand-painting in Progress':
        return 1;
      case 'Varnish & Curing':
        return 2;
      case 'Ready for Dispatch':
        return 3;
      case 'Delivered':
        return 4;
      default:
        return 0;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-2xl w-full my-8 p-6 sm:p-8 border border-[#FAF3E0] shadow-2xl relative space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-[#FAF3E0]"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#5B7051]">
            Paint Petal Studio
          </span>
          <h2 className="font-playfair text-2xl font-bold text-[#1B2B4C]">
            Track Your Handcrafted Artwork
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Enter your Order ID (e.g. PPS-84729) or Phone Number to check real-time studio status.
          </p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. PPS-84729 or 9876543210"
              className="w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-2xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
            />
          </div>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-2xl bg-[#1B2B4C] text-white font-semibold text-xs sm:text-sm hover:bg-[#C86D82] transition-colors"
          >
            Track Status
          </button>
        </form>

        {/* Search Results */}
        {searched && (
          <div>
            {!foundOrder ? (
              <div className="p-6 rounded-2xl bg-[#FAF3E0]/60 text-center space-y-2">
                <Package className="w-8 h-8 text-[#C86D82] mx-auto" />
                <p className="font-bold text-sm text-[#1B2B4C]">No active order found for "{searchQuery}"</p>
                <p className="text-xs text-gray-500">
                  Please verify your Order ID or message Paint Petal Studio directly on WhatsApp for help.
                </p>
                <a
                  href="https://wa.me/919769645983?text=Hi!%20I%20am%20looking%20for%20my%20order%20status."
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-bold hover:underline mt-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Check Order Status via WhatsApp (+91 97696 45983)</span>
                </a>
              </div>
            ) : (
              <div className="p-6 rounded-3xl bg-white border border-[#E2CEB9] shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-[#FAF3E0] pb-3">
                  <div>
                    <span className="text-xs text-gray-400">Order ID</span>
                    <h3 className="font-playfair font-bold text-lg text-[#1B2B4C]">#{foundOrder.id}</h3>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Customer</span>
                    <p className="text-xs font-semibold text-[#1B2B4C]">{foundOrder.customerName}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400">Order Date</span>
                    <p className="text-xs font-semibold text-[#1B2B4C]">{foundOrder.date}</p>
                  </div>
                </div>

                {/* Progress Steps Timeline */}
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5B7051]">
                    Artwork Studio Pipeline
                  </span>

                  <div className="relative pl-6 border-l-2 border-[#E2CEB9] space-y-6 my-4">
                    {statusSteps.map((step, idx) => {
                      const currentIdx = getStepIndex(foundOrder.status);
                      const isDone = idx <= currentIdx;
                      const isCurrent = idx === currentIdx;

                      return (
                        <div key={step.title} className="relative">
                          <div
                            className={`absolute -left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                              isDone
                                ? 'bg-emerald-600 text-white'
                                : 'bg-[#FAF3E0] text-gray-400 border border-[#E2CEB9]'
                            }`}
                          >
                            {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                          </div>

                          <div className="pl-2">
                            <h4
                              className={`text-xs font-bold ${
                                isCurrent
                                  ? 'text-[#C86D82]'
                                  : isDone
                                  ? 'text-[#1B2B4C]'
                                  : 'text-gray-400'
                              }`}
                            >
                              {step.title} {isCurrent && ' (Current Status)'}
                            </h4>
                            <p className="text-[11px] text-gray-500 mt-0.5">{step.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* WhatsApp Notice Callout */}
                <div className="bg-amber-50 border border-amber-300 rounded-2xl p-3 text-xs text-amber-950 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">Need live photo updates of your painting?</p>
                    <p className="text-[11px] text-amber-900/90 mt-0.5">
                      Confirm on WhatsApp at <strong>+91 97696 45983</strong> to receive progress photos of your artwork directly from Paint Petal Studio!
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
