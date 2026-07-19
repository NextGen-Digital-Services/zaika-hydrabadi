import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Leaf, Flame } from 'lucide-react';

export function MenuItemCard({ item }) {
  const getWhatsAppLink = (itemName) => {
    const text = encodeURIComponent(`Hello! I want to order "${itemName}" from the Zaikedar Hyderabadi menu. Please coordinate the delivery details.`);
    return `https://wa.me/919999999999?text=${text}`;
  };

  return (
    <Card className="flex flex-col h-full bg-[#141414] border-[#B8860B]/15 relative group">
      {/* Veg/Non-Veg Tag */}
      <div className="absolute top-4 right-4 z-10 p-1.5 bg-[#0A0A0A] border border-[#B8860B]/30 flex items-center justify-center">
        {item.is_veg ? (
          <Leaf className="text-green-600 w-4 h-4" />
        ) : (
          <Flame className="text-[#C9A227] w-4 h-4" />
        )}
      </div>

      {/* Dish Image */}
      <div className="relative w-full h-52 mb-6 overflow-hidden bg-[#0A0A0A] border border-[#B8860B]/10">
        <img 
          src={item.image_url || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop'} 
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Card Info */}
      <div className="flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className="font-serif font-bold text-xl text-[#F5F1E8] group-hover:text-[#C9A227] transition-colors">
              {item.name}
            </h3>
          </div>
          <p className="text-xs text-gray-400 font-sans leading-relaxed mb-6">
            {item.description}
          </p>
        </div>

        {/* Footer Details */}
        <div className="pt-4 border-t border-[#B8860B]/10 flex items-center justify-between mt-auto">
          <span className="font-serif font-bold text-lg text-[#C9A227]">
            ₹{item.price}
          </span>
          <a href={getWhatsAppLink(item.name)} target="_blank" rel="noopener noreferrer">
            <Button variant="primary" size="sm" className="px-4 py-2 text-xs">
              Order via WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </Card>
  );
}
