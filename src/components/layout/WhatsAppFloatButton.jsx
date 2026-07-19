import React from 'react';
import { MessageCircle } from 'lucide-react';

export function WhatsAppFloatButton() {
  const whatsappUrl = "https://wa.me/919999999999?text=Hello!%20I%20would%20like%20to%20order%20some%20delicious%20Hyderabadi%20Biryani!";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#C9A227] hover:bg-[#B8860B] text-[#0A0A0A] shadow-[0_0_15px_rgba(201,162,39,0.4)] hover:scale-110 active:scale-95 transition-all duration-300 animate-gold-pulse"
      aria-label="Order on WhatsApp"
    >
      <MessageCircle size={28} className="fill-[#0A0A0A]" />
    </a>
  );
}
