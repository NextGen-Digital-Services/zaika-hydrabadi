import React, { useState } from 'react';
import { Star } from 'lucide-react';

export function StarRating({ 
  rating = 0, 
  onChange, 
  readOnly = true, 
  size = 18,
  className = '' 
}) {
  const [hoverRating, setHoverRating] = useState(0);

  const handleClick = (value) => {
    if (readOnly || !onChange) return;
    onChange(value);
  };

  const handleMouseEnter = (value) => {
    if (readOnly) return;
    setHoverRating(value);
  };

  const handleMouseLeave = () => {
    if (readOnly) return;
    setHoverRating(0);
  };

  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`flex items-center gap-1 ${className}`}>
      {stars.map((star) => {
        const isFilled = hoverRating > 0 ? star <= hoverRating : star <= rating;
        return (
          <button
            key={star}
            type="button"
            className={`${readOnly ? 'cursor-default' : 'cursor-pointer transition-transform hover:scale-125 focus:outline-none'}`}
            onClick={() => handleClick(star)}
            onMouseEnter={() => handleMouseEnter(star)}
            onMouseLeave={handleMouseLeave}
            disabled={readOnly}
          >
            <Star
              size={size}
              className={`${
                isFilled 
                  ? 'fill-[#C9A227] text-[#C9A227]' 
                  : 'text-gray-600 fill-transparent'
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}
