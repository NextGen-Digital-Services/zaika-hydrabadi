import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';

export function FranchiseCTA() {
  return (
    <section className="relative py-20 md:py-28 bg-[#141414] border-t border-b border-[#B8860B]/20 overflow-hidden px-6 md:px-12 text-center flex flex-col items-center justify-center">
      {/* Background visual element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border border-[#B8860B]/10 pointer-events-none" />
      
      <div className="relative z-10 max-w-4xl flex flex-col items-center">
        <span className="text-[#C9A227] font-sans font-semibold text-xs md:text-sm tracking-[0.3em] uppercase mb-4">
          Partnership Opportunities
        </span>
        <h2 className="text-3xl md:text-6xl font-serif font-bold text-[#F5F1E8] tracking-wide mb-6 leading-tight max-w-2xl">
          Bring Zaikedar Hyderabadi To Your City
        </h2>
        <p className="text-sm md:text-base text-gray-400 font-sans max-w-xl leading-relaxed mb-8">
          Join India's fastest growing premium biryani-led restaurant chain. Unlock high ROI potential, comprehensive operational training, and raw spice supply chain consistency support.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/franchise">
            <Button variant="primary" size="lg">
              Explore Franchise Benefits
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg">
              Talk to Expansion Team
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
