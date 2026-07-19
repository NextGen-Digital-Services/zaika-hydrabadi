import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { SEO } from '../seo/SEO';
import { UtensilsCrossed } from 'lucide-react';

export default function NotFound() {
  return (
    <>
      <SEO title="Page Not Found — Zaikedar Hyderabadi" description="The page you are looking for does not exist." />
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 bg-[#0A0A0A] text-[#F5F1E8]">
        <UtensilsCrossed size={64} className="text-[#C9A227] mb-6 animate-pulse" />
        <h1 className="font-serif font-bold text-4xl md:text-6xl text-[#C9A227] tracking-wider mb-4 uppercase">
          404 — Lost Recipe
        </h1>
        <p className="font-sans text-sm md:text-base text-gray-400 max-w-md leading-relaxed mb-8">
          The culinary corridor you are trying to access does not exist or has been archived by our Nizami master chefs.
        </p>
        <Link to="/">
          <Button variant="primary" size="md">
            Return to Royal Home
          </Button>
        </Link>
      </div>
    </>
  );
}
