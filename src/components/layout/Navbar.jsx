import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu as MenuIcon, X, UtensilsCrossed } from 'lucide-react';
import { Button } from '../ui/Button';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Offers', path: '/offers' },
    { name: 'Reviews', path: '/reviews' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Franchise', path: '/franchise' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 bg-[#0A0A0A] border-b border-[#B8860B]/20 py-4 px-6 md:px-12 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <UtensilsCrossed className="text-[#C9A227] w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
          <div className="flex flex-col">
            <span className="font-serif font-bold text-lg md:text-xl tracking-wider text-[#F5F1E8] group-hover:text-[#C9A227] transition-colors">
              ZAIKEDAR HYDERABADI
            </span>
            <span className="text-[9px] font-sans tracking-[0.3em] text-[#C9A227] uppercase">
              Asli Zaika, Royal Andaaz
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`font-sans text-xs uppercase tracking-widest font-semibold hover:text-[#C9A227] transition-colors ${
                isActive(link.path) 
                  ? 'text-[#C9A227] border-b-2 border-[#C9A227] pb-1' 
                  : 'text-[#F5F1E8] pb-1'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden lg:block">
          <a href="https://wa.me/919999999999?text=Hello!%20I%20would%20like%20to%20order%20some%20delicious%20Hyderabadi%20Biryani!" target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="sm">Order Now</Button>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-[#F5F1E8] hover:text-[#C9A227] focus:outline-none"
        >
          {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0A0A0A] border-b border-[#B8860B]/20 py-6 px-6 flex flex-col gap-4 animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`font-sans text-xs uppercase tracking-widest font-semibold py-2 hover:text-[#C9A227] ${
                isActive(link.path) ? 'text-[#C9A227]' : 'text-[#F5F1E8]'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://wa.me/919999999999?text=Hello!%20I%20would%20like%20to%20order%20some%20delicious%20Hyderabadi%20Biryani!" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="w-full mt-2"
          >
            <Button variant="primary" size="sm" className="w-full">Order Now</Button>
          </a>
        </div>
      )}
    </nav>
  );
}
