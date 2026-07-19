import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { Percent, Calendar } from 'lucide-react';

export function OffersStrip() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  const mockOffers = [
    {
      id: 'offer-1',
      title: 'Flat 15% OFF on First WhatsApp Order',
      description: 'Use coupon ZAIKEDAR15 on your first order placed via WhatsApp. Limited time offer.',
      image_url: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'offer-2',
      title: 'Royal Happy Hours Combo Deal',
      description: 'Get a free premium Cold Coffee with any Large Mutton Dum Biryani from 3 PM to 6 PM (Mon-Fri).',
      image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop',
    }
  ];

  useEffect(() => {
    async function fetchOffers() {
      try {
        const { data } = await supabase
          .from('offers')
          .select('*')
          .eq('is_active', true);
        
        if (data && data.length > 0) {
          setOffers(data);
        } else {
          setOffers(mockOffers);
        }
      } catch (e) {
        setOffers(mockOffers);
      } finally {
        setLoading(false);
      }
    }
    fetchOffers();
  }, []);

  const getWhatsAppClaimLink = (offerTitle) => {
    const text = encodeURIComponent(`Hello! I want to claim the offer: "${offerTitle}". Please process my order!`);
    return `https://wa.me/919999999999?text=${text}`;
  };

  return (
    <section className="py-20 md:py-28 bg-[#141414] border-t border-[#B8860B]/10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          title="Royal Banners & Festive Offers"
          eyebrow="Special Deals"
          description="Indulge in Nizam feast combos and limited-time discounts created to elevate your dining celebrations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <Card key={offer.id} className="relative flex flex-col md:flex-row gap-6 bg-[#0A0A0A] border-[#B8860B]/20 p-6 overflow-hidden group">
              {/* Offer Image */}
              <div className="w-full md:w-48 h-40 shrink-0 overflow-hidden bg-[#141414] border border-[#B8860B]/10">
                <img 
                  src={offer.image_url || 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop'} 
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Offer Content */}
              <div className="flex flex-col justify-between flex-grow">
                <div>
                  <div className="flex items-center gap-2 mb-2 text-[#C9A227]">
                    <Percent size={16} />
                    <span className="text-xs uppercase font-semibold font-sans tracking-widest">Active Promotion</span>
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#F5F1E8] mb-2 line-clamp-1">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed mb-4">
                    {offer.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#B8860B]/10 mt-auto">
                  <span className="text-[10px] text-gray-500 flex items-center gap-1.5 font-sans">
                    <Calendar size={12} /> Claim via WhatsApp
                  </span>
                  <a href={getWhatsAppClaimLink(offer.title)} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="sm" className="px-4 py-2 text-xs">
                      Claim Now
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
