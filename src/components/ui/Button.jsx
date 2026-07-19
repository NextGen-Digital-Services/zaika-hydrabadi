import React from 'react';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  onClick, 
  type = 'button',
  disabled = false,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-sans font-semibold transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider text-xs md:text-sm';
  
  const variants = {
    primary: 'bg-[#C9A227] text-[#0A0A0A] hover:bg-[#B8860B] active:scale-95 shadow-[0_0_10px_rgba(201,162,39,0.2)] hover:shadow-[0_0_20px_rgba(201,162,39,0.5)] border border-[#C9A227]',
    outline: 'bg-transparent text-[#C9A227] border-2 border-[#C9A227] hover:bg-[#C9A227] hover:text-[#0A0A0A] active:scale-95',
    secondary: 'bg-[#141414] text-[#F5F1E8] border border-[#B8860B] hover:bg-[#C9A227] hover:text-[#0A0A0A] active:scale-95',
    danger: 'bg-red-800 text-white hover:bg-red-950 active:scale-95 border border-red-700',
  };

  const sizes = {
    sm: 'px-4 py-2 rounded-none text-xs',
    md: 'px-6 py-3 rounded-none text-sm',
    lg: 'px-8 py-4 rounded-none text-base',
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}
