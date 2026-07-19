import React from 'react';

export function MenuCategoryTabs({ 
  categories = [], 
  activeCategory = '', 
  onCategoryChange 
}) {
  return (
    <div className="sticky top-[73px] z-40 bg-[#0A0A0A] border-b border-[#B8860B]/20 py-4 px-2 md:px-6 w-full backdrop-blur-none">
      <div className="max-w-7xl mx-auto flex items-center justify-start md:justify-center gap-2 md:gap-4 overflow-x-auto no-scrollbar scroll-smooth whitespace-nowrap">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`px-4 py-2.5 font-sans text-xs uppercase tracking-widest font-semibold border transition-all duration-300 ${
                isActive 
                  ? 'bg-[#C9A227] text-[#0A0A0A] border-[#C9A227]' 
                  : 'bg-[#141414] text-[#F5F1E8] border-[#B8860B]/20 hover:border-[#C9A227] hover:text-[#C9A227]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
