import React, { useState } from 'react'
import { Share2, Check, ArrowRight, ShieldCheck } from 'lucide-react'
import reviewsPayload from '../data/google-reviews.json'
import { OptimizedImage } from './OptimizedImage'

interface ReviewItem {
  id: string
  name: string
  initials: string
  avatarUrl?: string
  badge?: string
  timeAgo: string
  reviewText: string
  rating: number
}

// Avatar component with graceful image fallback to initials
const ReviewerAvatar: React.FC<{
  src?: string
  name: string
  initials: string
  className?: string
}> = ({ src, name, initials, className = 'w-10 h-10' }) => {
  const [imageError, setImageError] = useState(false)

  if (src && !imageError) {
    return (
      <OptimizedImage
        src={src}
        alt={name}
        onError={() => setImageError(true)}
        className={`${className} rounded-full object-cover shrink-0 ring-1 ring-black/5 shadow-2xs`}
      />
    )
  }

  // Fallback colored avatar
  return (
    <div
      className={`${className} rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs ring-1 ring-black/5`}
    >
      {initials}
    </div>
  )
}

export const GoogleReviewsSection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const { cid, placeId, rating, totalReviews, reviews } = reviewsPayload as {
    businessName: string
    rating: number
    totalReviews: number
    cid: string
    placeId: string
    reviews: ReviewItem[]
  }

  const mapsPlaceUrl = `https://www.google.com/maps?cid=${cid}`
  const writeReviewUrl = `https://search.google.com/local/writereview?placeid=${placeId}`

  const handleShare = (id: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(mapsPlaceUrl)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 2000)
    }
  }

  return (
    <section
      id="reviews"
      className="relative py-20 sm:py-28 bg-[#F8FAFC] border-t border-slate-200/70 overflow-hidden font-sans"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 reveal-on-scroll">
          {/* Top Pill Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-[11px] font-semibold text-slate-700 tracking-wider uppercase shadow-2xs">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Google Verified Reviews</span>
          </div>

          {/* Main Title */}
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#111827] tracking-tight mt-4 mb-3 leading-tight">
            Real Reviews From Real Clients & Founders
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Rated {rating.toFixed(1)} out of 5 stars by verified clients on Google Maps & Google Business.
          </p>
        </div>

        {/* 3-Column Reviews Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {/* =========================================================================
              CARD 1: Official Google Business Rating & "Write a review"
              ========================================================================= */}
          <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:border-slate-300 transition-all duration-300 flex flex-col justify-between text-center reveal-on-scroll">
            <div className="flex flex-col items-center">
              {/* Google Wordmark Logo */}
              <div className="flex items-center justify-center gap-1 mb-2">
                <span className="font-bold text-2xl tracking-tighter text-[#4285F4]">G</span>
                <span className="font-bold text-2xl tracking-tighter text-[#EA4335]">o</span>
                <span className="font-bold text-2xl tracking-tighter text-[#FBBC05]">o</span>
                <span className="font-bold text-2xl tracking-tighter text-[#4285F4]">g</span>
                <span className="font-bold text-2xl tracking-tighter text-[#34A853]">l</span>
                <span className="font-bold text-2xl tracking-tighter text-[#EA4335]">e</span>
              </div>

              {/* Business Name */}
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                PM Web Solutions
              </h3>

              {/* Rating & Gold Stars */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-2xl font-black text-slate-900">{rating.toFixed(1)}</span>
                <div role="img" className="flex items-center gap-0.5 text-[#FBBC05]" aria-label="5 out of 5 stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>

              {/* Verified Count */}
              <span className="text-xs text-slate-400 font-medium mt-1">
                Based on {totalReviews} Google reviews
              </span>

              {/* Overlapping Reviewer Avatars with Real Photos */}
              <div className="flex items-center justify-center -space-x-2 my-4">
                {reviews.slice(0, 5).map((rev) => (
                  <ReviewerAvatar
                    key={rev.id}
                    src={rev.avatarUrl}
                    name={rev.name}
                    initials={rev.initials}
                    className="w-8 h-8 ring-2 ring-white"
                  />
                ))}
              </div>
            </div>

            {/* Write a review Button linking directly to verified Place ID */}
            <a
              href={writeReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#111827] hover:bg-slate-800 text-white font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl flex items-center justify-center transition-all duration-200 shadow-sm cursor-pointer active:scale-98"
            >
              Write a review
            </a>
          </div>

          {/* =========================================================================
              CARDS 2 - 6: Verified Real Google Reviews (Clean, no owner response)
              ========================================================================= */}
          {reviews.map((rev, idx) => (
            <div
              key={rev.id}
              className={`bg-white rounded-2xl p-6 border border-slate-200/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.06)] hover:border-slate-300 transition-all duration-300 flex flex-col justify-between reveal-on-scroll ${
                idx % 3 === 0 ? 'reveal-delay-100' : idx % 3 === 1 ? 'reveal-delay-200' : 'reveal-delay-300'
              }`}
            >
              <div>
                {/* Reviewer Header with Real Profile Photo */}
                <div className="flex items-center gap-3">
                  <ReviewerAvatar
                    src={rev.avatarUrl}
                    name={rev.name}
                    initials={rev.initials}
                    className="w-10 h-10"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h4 className="text-sm font-bold text-slate-900 truncate">
                        {rev.name}
                      </h4>
                      <span title="Google Verified Review">
                        <ShieldCheck className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                      </span>
                    </div>
                    <span className="text-[11px] text-slate-400 block truncate">
                      {rev.badge ? `${rev.badge} • ${rev.timeAgo}` : rev.timeAgo}
                    </span>
                  </div>
                </div>

                {/* 5 Gold Stars */}
                <div role="img" className="flex items-center gap-0.5 text-[#FBBC05] my-3" aria-label="5 stars">
                  {[...Array(rev.rating)].map((_, i) => (
                    <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                {/* Review Text (Clean, uninterrupted testimonial) */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
                  &ldquo;{rev.reviewText}&rdquo;
                </p>
              </div>

              {/* Card Footer: View on Google + Share */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between">
                <a
                  href={mapsPlaceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-500 hover:text-slate-900 transition-colors"
                >
                  <svg viewBox="0 0 24 24" className="w-3 h-3 shrink-0" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span>View on Google</span>
                </a>

                <button
                  type="button"
                  onClick={() => handleShare(rev.id)}
                  title="Share this review link"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-all cursor-pointer"
                >
                  {copiedId === rev.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Pill linking to Google Maps */}
        <div className="mt-12 flex justify-center">
          <a
            href={mapsPlaceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-6 py-2.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-xs hover:bg-slate-50 hover:border-slate-300 transition-all duration-200 cursor-pointer active:scale-98"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span>Read all reviews on Google Maps</span>
            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>
      </div>
    </section>
  )
}
