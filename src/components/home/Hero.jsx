import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';

export function Hero({ headline, subheadline }) {
  const defaultHeadline = "Zaikedar Hyderabadi — Asli Zaika, Royal Andaaz";
  const defaultSubheadline = "Experience the legendary, slow-cooked royal dum biryanis and modern comfort classics crafted to perfection.";

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-[#0A0A0A] overflow-hidden px-6 py-20">
      {/* Background Image overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center opacity-30" 
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=1600&auto=format&fit=crop')` 
        }}
      />
      {/* Dark gradient fallback overlay to keep text hyper-readable */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-[#0A0A0A] z-0" />
      
      {/* Decorative Gold Side Accents */}
      <div className="absolute top-1/2 left-4 -translate-y-1/2 hidden md:block w-[1px] h-32 bg-gradient-to-b from-transparent via-[#C9A227] to-transparent opacity-50" />
      <div className="absolute top-1/2 right-4 -translate-y-1/2 hidden md:block w-[1px] h-32 bg-gradient-to-b from-transparent via-[#C9A227] to-transparent opacity-50" />

      <div className="relative z-10 max-w-4xl text-center flex flex-col items-center">
        {/* Uppercase Brand Accent */}
        <motion.span 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#C9A227] font-sans font-semibold text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
        >
          A Heritage of Culinary Perfection
        </motion.span>
        
        {/* Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl md:text-7xl font-serif font-bold text-[#F5F1E8] tracking-wide leading-tight mb-6"
        >
          {headline || defaultHeadline}
        </motion.h1>
        
        {/* Subheadline */}
        <motion.p 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-xl text-gray-300 font-sans max-w-2xl leading-relaxed mb-10"
        >
          {subheadline || defaultSubheadline}
        </motion.p>
        
        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="https://wa.me/919999999999?text=Hello!%20I%20would%20like%20to%20order%20some%20delicious%20Hyderabadi%20Biryani!" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="lg" className="w-full sm:w-auto">
              Order on WhatsApp
            </Button>
          </a>
          <Link to="/menu">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Explore Our Menu
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
