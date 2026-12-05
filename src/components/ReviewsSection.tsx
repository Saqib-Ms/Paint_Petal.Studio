import React, { useEffect, useState } from 'react';
import { PRODUCTS, REVIEWS } from '../data/products';
import { CustomerReview } from '../types';
import { Star, Heart, CheckCircle, MessageCircle, Send, PenLine, Instagram } from 'lucide-react';

const REVIEWS_STORAGE_KEY = 'paint_petal_customer_reviews';

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<CustomerReview[]>(() => {
    try {
      const saved = localStorage.getItem(REVIEWS_STORAGE_KEY);
      if (saved) {
        const parsed: CustomerReview[] = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
      return REVIEWS;
    } catch {
      return REVIEWS;
    }
  });

  const [reviewerName, setReviewerName] = useState('');
  const [location, setLocation] = useState('');
  const [productTitle, setProductTitle] = useState(PRODUCTS[0]?.title || 'Personalised Resin Keychains');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [reviews]);

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
      : '5.0';

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!reviewerName.trim() || !comment.trim()) {
      setFormError('Please enter your name and write a short review.');
      return;
    }

    const initialLetter = reviewerName.trim().charAt(0).toUpperCase();
    const newReview: CustomerReview = {
      id: `rev-${Date.now()}`,
      name: reviewerName.trim(),
      rating,
      date: new Date().toISOString().split('T')[0],
      productTitle,
      comment: comment.trim(),
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(initialLetter)}&background=FAF3E0&color=1B2B4C&bold=true`,
      location: location.trim() || 'India',
    };

    setReviews((prev) => [newReview, ...prev]);
    setReviewerName('');
    setLocation('');
    setComment('');
    setRating(5);
    setSubmittedSuccess(true);
    setTimeout(() => setSubmittedSuccess(false), 3500);
  };

  const activeStar = hoverRating ?? rating;

  return (
    <section id="reviews-section" className="py-14 bg-[#FFFDF9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Title + Rating Summary */}
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center gap-1 text-[#C86D82] text-xs font-bold uppercase tracking-widest bg-[#FAF3E0] px-3 py-1 rounded-full">
            <Heart className="w-3.5 h-3.5 fill-[#C86D82]" />
            <span>Loved by Art Enthusiasts</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl font-extrabold text-[#1B2B4C]">
            Customer Stories & Reviews
          </h2>
          <p className="text-xs sm:text-sm text-gray-600">
            Read what our patrons say about receiving custom magnets, keychains, and paintings from Paint Petal Studio — or share your own experience!
          </p>

          <div className="pt-2 inline-flex items-center gap-3 bg-white border border-[#FAF3E0] shadow-xs px-4 py-2 rounded-full">
            <div className="flex items-center gap-1 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-sm font-extrabold text-[#1B2B4C]">{avgRating} / 5.0</span>
            <span className="text-xs text-gray-500">({reviews.length} verified reviews)</span>
          </div>
        </div>

        {/* Leave a Review & Rating Form */}
        <div className="bg-[#FAF3E0]/55 border border-[#E2CEB9] rounded-3xl p-6 sm:p-8 shadow-sm max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-9 h-9 rounded-full bg-[#C86D82] text-white flex items-center justify-center shrink-0">
              <PenLine className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-playfair text-xl font-bold text-[#1B2B4C]">
                Leave a Review & Rating
              </h3>
              <p className="text-xs text-gray-600">
                Purchased from Paint Petal Studio? Rate your creation and share your feedback!
              </p>
            </div>
          </div>

          {submittedSuccess && (
            <div className="mb-4 p-3 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-semibold flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Thank you! Your review and rating have been published below.</span>
            </div>
          )}

          {formError && (
            <div className="mb-4 p-3 rounded-2xl bg-rose-50 border border-rose-300 text-rose-800 text-xs font-semibold">
              {formError}
            </div>
          )}

          <form onSubmit={handleSubmitReview} className="space-y-4">
            {/* Interactive Star Rating */}
            <div>
              <label className="text-xs font-bold text-[#1B2B4C] block mb-1.5">
                Your Rating *
              </label>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5].map((starValue) => (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() => setRating(starValue)}
                    onMouseEnter={() => setHoverRating(starValue)}
                    onMouseLeave={() => setHoverRating(null)}
                    className="p-1 transition-transform hover:scale-115 focus:outline-none"
                    aria-label={`Rate ${starValue} out of 5 stars`}
                  >
                    <Star
                      className={`w-6 h-6 transition-colors ${
                        starValue <= activeStar
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-gray-300 fill-gray-100'
                      }`}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs font-semibold text-[#5B7051]">
                  {activeStar === 5
                    ? '5/5 • Loved it!'
                    : activeStar === 4
                    ? '4/5 • Very Good'
                    : activeStar === 3
                    ? '3/5 • Good'
                    : activeStar === 2
                    ? '2/5 • Fair'
                    : '1/5 • Needs Improvement'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  placeholder="e.g. Ananya Verma"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">
                  City / Location (Optional)
                </label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. Mumbai, Maharashtra"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">
                  Product Purchased
                </label>
                <select
                  value={productTitle}
                  onChange={(e) => setProductTitle(e.target.value)}
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.title}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-[#1B2B4C] block mb-1">
                Your Review *
              </label>
              <textarea
                required
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share what you liked about the artwork, quality, packaging, or gifting experience..."
                className="w-full text-xs sm:text-sm px-3.5 py-2.5 rounded-xl border border-[#E2CEB9] bg-white focus:outline-none focus:ring-2 focus:ring-[#C86D82]"
              />
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-full bg-[#1B2B4C] hover:bg-[#C86D82] text-white font-semibold text-xs sm:text-sm transition-colors shadow-sm flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Submit Review</span>
              </button>
            </div>
          </form>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white p-6 rounded-3xl border border-[#FAF3E0] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400">{review.date}</span>
                </div>

                {review.productTitle && (
                  <span className="inline-block text-[10px] font-semibold text-[#5B7051] bg-[#FAF3E0]/80 px-2.5 py-0.5 rounded-full">
                    {review.productTitle}
                  </span>
                )}

                <p className="text-xs text-gray-700 italic leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              <div className="pt-3 border-t border-[#FAF3E0] flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-[#C86D82]/30"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <div className="flex items-center gap-1">
                    <h4 className="font-playfair font-bold text-xs text-[#1B2B4C]">
                      {review.name}
                    </h4>
                    <CheckCircle className="w-3 h-3 text-emerald-600 shrink-0" />
                  </div>
                  <span className="text-[10px] text-gray-400 block">{review.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Direct Order Callout Box */}
        <div className="bg-gradient-to-r from-[#C86D82] via-[#B25A6F] to-[#C86D82] text-white rounded-3xl p-8 text-center space-y-4 shadow-xl">
          <h3 className="font-playfair text-2xl sm:text-3xl font-bold">
            Looking for Custom Handmade Art for Gifting?
          </h3>
          <p className="text-xs sm:text-sm opacity-90 max-w-2xl mx-auto">
            Thank you for supporting handmade art! Get in touch directly with Paint Petal Studio on WhatsApp or Instagram to personalize your custom magnet, keychain, or canvas painting.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="https://wa.me/919769645983?text=Hi%20Paint%20Petal%20Studio!%20I%20would%20like%20to%20order%20custom%20handmade%20art."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm px-8 py-3.5 rounded-full transition-all shadow-lg transform hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" />
              <span>💬 Order via WhatsApp (+91 97696 45983)</span>
            </a>

            <a
              href="https://www.instagram.com/paint.petal.studio/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-white text-[#1B2B4C] hover:bg-[#FAF3E0] font-extrabold text-sm px-7 py-3.5 rounded-full transition-all shadow-lg transform hover:scale-105"
            >
              <Instagram className="w-5 h-5 text-pink-600" />
              <span>Instagram: @paint.petal.studio</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
