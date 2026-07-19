import React from 'react';

export function SectionHeading({ 
  title, 
  eyebrow, 
  description, 
  align = 'center',
  light = false,
  className = '' 
}) {
  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col mb-12 md:mb-16 ${alignment[align]} ${className}`}>
      {eyebrow && (
        <span className="text-[#C9A227] font-sans font-semibold text-xs md:text-sm tracking-[0.25em] uppercase mb-3">
          {eyebrow}
        </span>
      )}
      <h2 className={`text-3xl md:text-5xl font-serif font-bold tracking-wide ${light ? 'text-[#0A0A0A]' : 'text-[#F5F1E8]'} mb-4`}>
        {title}
      </h2>
      <div className="w-16 h-[2px] bg-[#C9A227] mb-4"></div>
      {description && (
        <p className={`max-w-2xl text-sm md:text-base font-sans ${light ? 'text-[#333333]' : 'text-gray-400'} leading-relaxed`}>
          {description}
        </p>
      )}
    </div>
  );
}
