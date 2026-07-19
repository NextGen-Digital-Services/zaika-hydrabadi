import React from 'react';
import { Card } from '../ui/Card';
import { StarRating } from '../ui/StarRating';
import { MapPin, Calendar, Utensils, Award } from 'lucide-react';

export function ReviewCard({ review }) {
  const formattedDate = review.created_at 
    ? new Date(review.created_at).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    : '';

  return (
    <Card className="bg-[#141414] border-[#B8860B]/15 p-6 flex flex-col justify-between h-full group relative">
      {/* Featured Ribbon */}
      {review.featured && (
        <div className="absolute top-0 right-6 bg-[#C9A227] text-[#0A0A0A] font-sans font-bold text-[9px] uppercase tracking-widest px-3 py-1 border-b border-l border-r border-[#B8860B] flex items-center gap-1">
          <Award size={10} /> Featured
        </div>
      )}

      <div>
        {/* Header: Name and Date */}
        <div className="flex justify-between items-start mb-3 gap-6">
          <div>
            <h4 className="font-serif font-bold text-lg text-[#F5F1E8] group-hover:text-[#C9A227] transition-colors">
              {review.customer_name}
            </h4>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
              <span className="text-[10px] text-gray-500 flex items-center gap-1 font-sans">
                <MapPin size={10} className="text-[#C9A227]" /> {review.city}
              </span>
              <span className="text-[10px] text-gray-500 flex items-center gap-1 font-sans">
                <Utensils size={10} className="text-[#C9A227]" /> {review.product_category}
              </span>
            </div>
          </div>
          
          {formattedDate && (
            <span className="text-[9px] text-gray-600 font-sans flex items-center gap-1 whitespace-nowrap mt-1">
              <Calendar size={10} /> {formattedDate}
            </span>
          )}
        </div>

        {/* Rating Stars */}
        <div className="flex items-center gap-2 mb-4">
          <StarRating rating={review.overall_rating} readOnly={true} size={14} />
          <span className="font-sans font-semibold text-xs text-[#C9A227]">
            {review.overall_rating} / 5
          </span>
        </div>

        {/* Text */}
        <p className="text-xs text-gray-300 font-sans leading-relaxed mb-6 italic">
          "{review.review_text}"
        </p>

        {/* Attached Photos */}
        {review.image_urls && review.image_urls.length > 0 && (
          <div className="flex gap-2 mb-6">
            {review.image_urls.map((img, idx) => (
              <a key={idx} href={img} target="_blank" rel="noopener noreferrer" className="w-16 h-16 border border-[#B8860B]/20 bg-[#0A0A0A] p-0.5 overflow-hidden block">
                <img src={img} alt="User upload" className="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
              </a>
            ))}
          </div>
        )}
      </div>

      {/* Sub-Ratings Grid (mini breakdown) */}
      <div className="border-t border-[#B8860B]/10 pt-4 mt-auto grid grid-cols-3 gap-y-2 gap-x-3 text-[10px] text-gray-500 font-sans">
        <div className="flex justify-between">
          <span>Taste</span>
          <span className="text-[#C9A227] font-semibold">{review.taste_rating}★</span>
        </div>
        <div className="flex justify-between">
          <span>Service</span>
          <span className="text-[#C9A227] font-semibold">{review.service_speed_rating}★</span>
        </div>
        <div className="flex justify-between">
          <span>Hygiene</span>
          <span className="text-[#C9A227] font-semibold">{review.hygiene_rating}★</span>
        </div>
        <div className="flex justify-between">
          <span>Staff</span>
          <span className="text-[#C9A227] font-semibold">{review.staff_behaviour_rating}★</span>
        </div>
        <div className="flex justify-between">
          <span>Value</span>
          <span className="text-[#C9A227] font-semibold">{review.value_for_money_rating}★</span>
        </div>
        <div className="flex justify-between">
          <span>Pack</span>
          <span className="text-[#C9A227] font-semibold">{review.packaging_rating}★</span>
        </div>
      </div>
    </Card>
  );
}
