import React, { useEffect, useState } from 'react';
import { CartItem, Order } from '../types';
import { X, CheckCircle, MessageCircle, Copy, ShieldAlert } from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onOrderPlaced: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  items,
  onOrderPlaced,
}) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setPlacedOrder(null);
    setFormError(null);
    setName('');
    setPhone('');
    setEmail('');
    setAddress('');
    setPincode('');
    setNotes('');
  }, [isOpen]);

  if (!isOpen) return null;

  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const getWhatsAppConfirmationUrl = (order: Order) => {
    const itemLines = order.items
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.product.title} (x${i.quantity}) - ₹${i.product.price * i.quantity}${
            i.customText ? ` [Custom: ${i.customText}]` : ''
          }`
      )
      .join('\n');

    const msg = `🎨 *NEW ORDER CONFIRMATION - PAINT PETAL STUDIO*\n\n*Order ID:* ${order.id}\n*Customer Name:* ${order.customerName}\n*Phone:* ${order.phone}${
      order.email ? `\n*Email:* ${order.email}` : ''
    }\n*Address:* ${order.address}${order.pincode ? ` (Pincode: ${order.pincode})` : ''}\n\n*Ordered Items:*\n${itemLines}\n\n*Total Amount:* ₹${order.totalAmount}\n*Notes:* ${order.notes || 'None'}\n\nI am confirming my order details above. Please share payment instructions on WhatsApp. (Note: I have read that direct GPay to this number is disabled).`;

    return `https://wa.me/919769645983?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!name.trim() || !phone.trim() || !address.trim()) {
      setFormError('Please fill in your name, phone number, and delivery address.');
      return;
    }

    const newOrder: Order = {
      id: `PPS-${Math.floor(10000 + Math.random() * 90000)}`,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      pincode: pincode.trim(),
      items: [...items],
      totalAmount: total,
      status: 'Order Received',
      whatsappConfirmed: false,
      notes: notes.trim(),
    };

    const whatsappUrl = getWhatsAppConfirmationUrl(newOrder);

    setPlacedOrder(newOrder);
    onOrderPlaced(newOrder);

    // Trigger direct WhatsApp order message upon submission
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyOrderId = (orderId: string) => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn overflow-y-auto">
      <div className="bg-[#FFFDF9] rounded-3xl max-w-xl w-full my-8 p-6 sm:p-8 border border-[#FAF3E0] shadow-2xl relative">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-400 hover:text-gray-700 hover:bg-[#FAF3E0]"
        >
          <X className="w-5 h-5" />
        </button>

        {!placedOrder ? (
          /* Step 1: Input Order Details Form */
          <div>
            <div className="mb-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#5B7051]">
                Paint Petal Studio
              </span>
              <h2 className="font-playfair text-2xl font-bold text-[#1B2B4C]">
                Delivery & Customer Details
              </h2>
              <p className="text-xs text-gray-500 mt-1">
                Enter your details below to send your order directly via WhatsApp.
              </p>
            </div>

            {/* Warning callout */}
            <div className="mb-5 bg-amber-50 border-l-4 border-amber-500 p-3 rounded-r-xl text-xs text-amber-900">
              <p className="font-bold">⚠️ Notice right after ordering:</p>
              <p className="text-[11px] mt-0.5 text-amber-900/90">
                Your order details will open directly on WhatsApp at <strong>+91 97696 45983</strong>.<br />
                <strong className="text-rose-700">❌ DO NOT send Google Pay (GPay) directly to this number.</strong>
              </p>
            </div>

            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 text-xs font-semibold">
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmitOrder} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Sharma"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">WhatsApp Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">Email Address (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@example.com"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">Full Delivery Address *</label>
                <textarea
                  required
                  rows={2}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat No., Building Name, Street, Landmark, City, State"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">Pincode *</label>
                  <input
                    type="text"
                    required
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value)}
                    placeholder="e.g. 400001"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">Gift Note / Custom Instructions</label>
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Please wrap with ribbon"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                  />
                </div>
              </div>

              {/* Order summary row */}
              <div className="pt-3 border-t border-[#FAF3E0] flex items-center justify-between">
                <div>
                  <span className="text-xs text-gray-500 block">Total Amount ({items.length} items)</span>
                  <span className="text-xl font-extrabold text-[#C86D82]">₹{total}</span>
                </div>

                <button
                  type="submit"
                  className="px-7 py-3 rounded-full bg-[#1B2B4C] text-white font-bold text-xs sm:text-sm hover:bg-[#C86D82] transition-colors shadow-md"
                >
                  Place Order & Send to WhatsApp
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Step 2: Direct WhatsApp Order Confirmation Screen */
          <div className="text-center space-y-5 animate-fadeIn">
            <div className="w-16 h-16 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-inner">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#5B7051]">
                Order Received!
              </span>
              <h2 className="font-playfair text-3xl font-extrabold text-[#1B2B4C] mt-1">
                Thank You, {placedOrder.customerName}!
              </h2>
              <div className="mt-2 inline-flex items-center gap-2 bg-[#FAF3E0] px-3 py-1 rounded-full text-xs font-bold text-[#1B2B4C]">
                <span>Order ID: #{placedOrder.id}</span>
                <button
                  onClick={() => handleCopyOrderId(placedOrder.id)}
                  className="text-[#C86D82] hover:underline flex items-center gap-0.5 text-[11px]"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copied ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Direct WhatsApp confirmation action section */}
            <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-white p-5 rounded-3xl border-2 border-emerald-400 shadow-md text-left space-y-3">
              <div className="flex items-center gap-2 text-emerald-900 font-extrabold text-sm">
                <MessageCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>MANDATORY NEXT STEP: Confirm on WhatsApp</span>
              </div>

              <p className="text-xs text-emerald-950 leading-relaxed">
                Your order is reserved in our studio queue. Click the button below if WhatsApp didn't open automatically to send your complete order message to <strong>Paint Petal Studio</strong>.
              </p>

              <a
                href={getWhatsAppConfirmationUrl(placedOrder)}
                target="_blank"
                rel="noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 animate-pulse"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Send Order Details on WhatsApp (+91 97696 45983)</span>
              </a>

              {/* High prominence GPay Warning Box */}
              <div className="bg-rose-50 border border-rose-300 rounded-2xl p-3.5 text-xs text-rose-950 flex items-start gap-2.5 mt-2">
                <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-rose-900">
                    ⚠️ PLEASE NOTE: DO NOT SEND GPAY TO THIS NUMBER!
                  </p>
                  <p className="text-[11px] text-rose-900/90 leading-relaxed mt-0.5">
                    Please <strong>DO NOT send direct Google Pay (GPay) payments</strong> to +91 97696 45983 without chatting first. Payment details and QR will be shared securely in your WhatsApp conversation.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-full border border-[#E2CEB9] text-xs font-semibold text-gray-700 hover:bg-[#FAF3E0]"
              >
                Return to Studio Home
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
