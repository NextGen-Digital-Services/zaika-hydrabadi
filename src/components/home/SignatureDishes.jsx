import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Star, Flame, Leaf } from 'lucide-react';

export function SignatureDishes() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fallback signature items if Supabase is not configured
  const mockSignatures = [
    {
      id: 'mock-1',
      name: 'Nizami Dum Biryani (Chicken)',
      description: 'Traditional long grain basmati rice layered with premium chicken cooked under dum with Nizami spices.',
      price: 299,
      image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
      is_veg: false,
    },
    {
      id: 'mock-2',
      name: 'Royal Mutton Dum Biryani',
      description: 'A heritage recipe featuring tender mutton marinated in yogurt and spices, slow-cooked in dum style.',
      price: 399,
      image_url: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop',
      is_veg: false,
    },
    {
      id: 'mock-3',
      name: 'Zaikedar Veg Dum Biryani',
      description: 'A rich combination of aromatic basmati rice and fresh garden vegetables slow cooked with traditional herbs.',
      price: 249,
      image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
      is_veg: true,
    },
    {
      id: 'mock-4',
      name: 'Royal Biryani Combo',
      description: 'Chicken Dum Biryani + Cold Coffee + Peri Peri Fries. The ultimate royal feast.',
      price: 499,
      image_url: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop',
      is_veg: false,
    }
  ];

  useEffect(() => {
    async function fetchSignatures() {
      try {
        const { data, error } = await supabase
          .from('menu_items')
          .select('*')
          .eq('is_available', true)
          .limit(4);
        
        if (data && data.length > 0) {
          setItems(data);
        } else {
          setItems(mockSignatures);
        }
      } catch (e) {
        setItems(mockSignatures);
      } finally {
        setLoading(false);
      }
    }
    fetchSignatures();
  }, []);

  const getWhatsAppLink = (itemName) => {
    const text = encodeURIComponent(`Hello! I would like to order "${itemName}" from Zaikedar Hyderabadi. Please confirm availability and delivery time.`);
    return `https://wa.me/919999999999?text=${text}`;
  };

  return (
    <section className="py-20 md:py-28 bg-[#141414] border-t border-[#B8860B]/10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          title="Signature Royal Delicacies"
          eyebrow="Must Try Flavors"
          description="Hand-picked favorites crafted with generations-old recipes, slow-cooked in the absolute traditional style."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <Card key={item.id} className="flex flex-col h-full bg-[#0A0A0A] border-[#B8860B]/20 relative group">
              {/* Veg / Non-Veg Indicator */}
              <div className="absolute top-4 right-4 z-10 p-1.5 bg-[#0A0A0A] border border-[#B8860B]/30 flex items-center justify-center">
                {item.is_veg ? (
                  <Leaf className="text-green-600 w-4 h-4" />
                ) : (
                  <Flame className="text-[#C9A227] w-4 h-4" />
                )}
              </div>

              {/* Dish Image */}
              <div className="relative w-full h-48 mb-6 overflow-hidden bg-[#141414]">
                <img 
                  src={item.image_url || 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop'} 
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Title & Desc */}
              <div className="flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-serif font-bold text-xl text-[#F5F1E8] mb-2 group-hover:text-[#C9A227] transition-colors line-clamp-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed mb-4 line-clamp-3">
                    {item.description}
                  </p>
                </div>
                
                {/* Price and CTA */}
                <div className="pt-4 border-t border-[#B8860B]/10 flex items-center justify-between mt-auto">
                  <span className="font-serif font-bold text-lg text-[#C9A227]">
                    ₹{item.price}
                  </span>
                  <a href={getWhatsAppLink(item.name)} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="sm" className="px-4 py-2 text-xs">
                      Order Now
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
