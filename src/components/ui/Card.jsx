import React from 'react';

export function Card({ 
  children, 
  className = '', 
  hoverEffect = true,
  onClick 
}) {
  const hoverStyles = hoverEffect 
    ? 'hover:scale-[1.02] hover:border-[#C9A227] hover:shadow-[0_0_15px_rgba(201,162,39,0.15)] cursor-pointer' 
    : '';

  return (
    <div 
      onClick={onClick}
      className={`bg-[#141414] border border-[#B8860B]/30 p-6 transition-all duration-300 ${hoverStyles} ${className}`}
    >
      {children}
    </div>
  );
}
