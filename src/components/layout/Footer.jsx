import React from 'react';
import { Link } from 'react-router-dom';
import { UtensilsCrossed, Phone, Mail, MapPin, Instagram } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#141414] border-t border-[#B8860B]/20 pt-16 pb-8 px-6 md:px-12 text-[#F5F1E8]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
        {/* Brand Info */}
        <div className="flex flex-col gap-4">
          <Link to="/" className="flex items-center gap-2">
            <UtensilsCrossed className="text-[#C9A227] w-6 h-6" />
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg md:text-xl tracking-wider">
                ZAIKEDAR HYDERABADI
              </span>
              <span className="text-[9px] font-sans tracking-[0.3em] text-[#C9A227] uppercase">
                Asli Zaika, Royal Andaaz
              </span>
            </div>
          </Link>
          <p className="text-sm text-gray-400 font-sans leading-relaxed">
            Bringing the rich culinary heritage of Hyderabad to your table. Indulge in our signature Dum-Pukht Biryanis and premium fast-casual comfort foods crafted for the royal palette.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="https://instagram.com/zaikedarhyderabadi" target="_blank" rel="noopener noreferrer" className="p-2 border border-[#B8860B]/30 hover:border-[#C9A227] text-gray-400 hover:text-[#C9A227] transition-all">
              <Instagram size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif font-bold text-lg text-[#C9A227] tracking-wider mb-6 uppercase">Quick Links</h3>
          <ul className="flex flex-col gap-3 font-sans text-sm text-gray-400">
            <li><Link to="/" className="hover:text-[#C9A227] transition-colors">Home</Link></li>
            <li><Link to="/menu" className="hover:text-[#C9A227] transition-colors">Signature Menu</Link></li>
            <li><Link to="/offers" className="hover:text-[#C9A227] transition-colors">Exclusive Offers</Link></li>
            <li><Link to="/reviews" className="hover:text-[#C9A227] transition-colors">Customer Reviews</Link></li>
            <li><Link to="/gallery" className="hover:text-[#C9A227] transition-colors">Gallery</Link></li>
            <li><Link to="/franchise" className="hover:text-[#C9A227] transition-colors">Franchise Opportunities</Link></li>
          </ul>
        </div>

        {/* Timing / Operational Hours */}
        <div>
          <h3 className="font-serif font-bold text-lg text-[#C9A227] tracking-wider mb-6 uppercase">Hours of Dining</h3>
          <ul className="flex flex-col gap-3 font-sans text-sm text-gray-400">
            <li className="flex justify-between border-b border-[#B8860B]/10 pb-2">
              <span>Monday - Friday</span>
              <span>11:00 AM - 11:30 PM</span>
            </li>
            <li className="flex justify-between border-b border-[#B8860B]/10 pb-2">
              <span>Saturday - Sunday</span>
              <span>11:00 AM - 12:00 AM</span>
            </li>
            <li className="flex flex-col gap-1 mt-2 text-xs text-[#C9A227]">
              <span>*Kitchen closes 30 minutes before shut-down.</span>
              <span>*Deliveries active until midnight.</span>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col gap-4 font-sans text-sm text-gray-400">
          <h3 className="font-serif font-bold text-lg text-[#C9A227] tracking-wider mb-2 uppercase">Contact Us</h3>
          <div className="flex gap-3 items-start">
            <MapPin size={18} className="text-[#C9A227] shrink-0 mt-0.5" />
            <span>12, Royal Plaza, Banjara Hills, Hyderabad, 500034</span>
          </div>
          <div className="flex gap-3 items-center">
            <Phone size={18} className="text-[#C9A227] shrink-0" />
            <a href="tel:+919999999999" className="hover:text-[#C9A227] transition-colors">+91 99999 99999</a>
          </div>
          <div className="flex gap-3 items-center">
            <Mail size={18} className="text-[#C9A227] shrink-0" />
            <a href="mailto:info@zaikedarhyderabadi.com" className="hover:text-[#C9A227] transition-colors font-sans">info@zaikedarhyderabadi.com</a>
          </div>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="max-w-7xl mx-auto border-t border-[#B8860B]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-sans text-xs text-gray-500">
        <p>&copy; {new Date().getFullYear()} Zaikedar Hyderabadi. All rights reserved.</p>
        <div className="flex gap-6">
          <Link to="/privacy-policy" className="hover:text-[#C9A227] transition-colors">Privacy Policy</Link>
          <Link to="/terms-and-conditions" className="hover:text-[#C9A227] transition-colors">Terms & Conditions</Link>
          <Link to="/admin" className="hover:text-[#C9A227] transition-colors font-semibold">Admin Portal</Link>
        </div>
      </div>
    </footer>
  );
}
