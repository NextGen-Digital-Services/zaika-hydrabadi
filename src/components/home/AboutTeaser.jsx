import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useCounter } from '../../hooks/useCounter';
import { Award, Users, Utensils, MapPin } from 'lucide-react';

export function AboutTeaser() {
  const [ref, isRevealed] = useScrollReveal({ threshold: 0.1 });
  
  const legacyCount = useCounter(12, 1500, isRevealed);
  const branchesCount = useCounter(8, 1500, isRevealed);
  const dishesCount = useCounter(45, 1500, isRevealed);
  const customersCount = useCounter(150, 1500, isRevealed); // represented in Thousands, e.g. 150K+

  const teaserStory = "Our legacy is built on the sands of time and the rich kitchens of the Nizams. We slow-cook our biryanis with selected hand-pounded spices to lock in the authentic flavors that Hyderabadi cuisine is world-famous for. Every meal is a tribute to royal hospitality.";

  return (
    <section ref={ref} className="py-20 md:py-28 bg-[#0A0A0A] border-t border-[#B8860B]/10 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative side shape */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A227]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column: Rich visual story container */}
        <div className="relative">
          {/* Main heritage image */}
          <div className="border border-[#B8860B]/30 p-2 bg-[#141414]">
            <img 
              src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop" 
              alt="Heritage Kitchen" 
              className="w-full h-[400px] object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          {/* Absolute floating panel */}
          <div className="absolute -bottom-6 -right-6 hidden sm:block bg-[#C9A227] text-[#0A0A0A] p-6 max-w-[240px] border border-[#B8860B] shadow-[0_4px_20px_rgba(0,0,0,0.5)]">
            <h4 className="font-serif font-bold text-xl mb-1">Authentic Dum-Pukht</h4>
            <p className="text-xs font-sans leading-relaxed">Cooked on slow charcoal embers for over 6 hours to unlock true legacy flavors.</p>
          </div>
        </div>

        {/* Right Column: Narrative details & stats */}
        <div className="flex flex-col">
          <SectionHeading 
            title="The Legacy of Nizam Palace"
            eyebrow="Our Story"
            align="left"
            description={teaserStory}
            className="mb-8 md:mb-10"
          />

          <div className="font-sans text-sm text-gray-400 leading-relaxed mb-10">
            <p className="mb-4">
              Founded in Hyderabad, Zaikedar Hyderabadi began with a single vision: to protect and serve the pristine integrity of Royal Nizam spices. We refrain from modern shortcuts, preserving the ancestral Dum-Pukht slow-cooking methodology.
            </p>
            <p>
              Today, while expanding across franchises, we maintain rigid taste-consistency checks, certifying that every spoon of biryani served is identical to the first dish ever plated.
            </p>
          </div>

          {/* Stats Counters Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#B8860B]/10">
            {/* Stat 1 */}
            <div className="flex flex-col items-center text-center p-4 bg-[#141414] border border-[#B8860B]/10">
              <Award className="text-[#C9A227] w-6 h-6 mb-2" />
              <span className="font-serif font-bold text-2xl md:text-3xl text-[#C9A227]">{legacyCount}+</span>
              <span className="text-[10px] uppercase font-sans tracking-wider text-gray-400 mt-1">Years of Legacy</span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center text-center p-4 bg-[#141414] border border-[#B8860B]/10">
              <MapPin className="text-[#C9A227] w-6 h-6 mb-2" />
              <span className="font-serif font-bold text-2xl md:text-3xl text-[#C9A227]">{branchesCount}</span>
              <span className="text-[10px] uppercase font-sans tracking-wider text-gray-400 mt-1">Royal Branches</span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center text-center p-4 bg-[#141414] border border-[#B8860B]/10">
              <Utensils className="text-[#C9A227] w-6 h-6 mb-2" />
              <span className="font-serif font-bold text-2xl md:text-3xl text-[#C9A227]">{dishesCount}+</span>
              <span className="text-[10px] uppercase font-sans tracking-wider text-gray-400 mt-1">Nizami Dishes</span>
            </div>

            {/* Stat 4 */}
            <div className="flex flex-col items-center text-center p-4 bg-[#141414] border border-[#B8860B]/10">
              <Users className="text-[#C9A227] w-6 h-6 mb-2" />
              <span className="font-serif font-bold text-2xl md:text-3xl text-[#C9A227]">{customersCount}K+</span>
              <span className="text-[10px] uppercase font-sans tracking-wider text-gray-400 mt-1">Happy Guests</span>
            </div>
          </div>

          <div className="mt-10 self-start">
            <Link to="/about">
              <Button variant="outline" size="md">
                Read Full Legacy
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
