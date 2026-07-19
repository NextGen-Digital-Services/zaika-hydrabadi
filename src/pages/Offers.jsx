import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { SEO } from '../seo/SEO';
import { Percent, Gift, Calendar, HelpCircle } from 'lucide-react';

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);

  const mockOffers = [
    {
      id: 'offer-1',
      title: 'Flat 15% OFF on First WhatsApp Order',
      description: 'Use coupon ZAIKEDAR15 on your first order placed via WhatsApp. Active this month.',
      image_url: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'offer-2',
      title: 'Royal Happy Hours Combo Deal',
      description: 'Get a free premium Cold Coffee with any Large Mutton Dum Biryani from 3 PM to 6 PM (Mon-Fri).',
      image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop',
    },
    {
      id: 'offer-3',
      title: 'Free Delivery on Orders Above ₹599',
      description: 'Order your favorite meal via WhatsApp and get free delivery straight to your doorstep (within 5km).',
      image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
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
    const text = encodeURIComponent(`Hello! I want to claim the offer: "${offerTitle}". Please place my order!`);
    return `https://wa.me/919999999999?text=${text}`;
  };

  return (
    <>
      <SEO 
        title="Active Restaurant Offers & Discounts — Zaikedar Hyderabadi"
        description="Exclusive biryani discount coupons and happy hour combos. Claim coupon discounts directly via WhatsApp ordering."
      />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Exclusive Offers & Combos" 
            eyebrow="Special Deals"
            description="Explore premium festive banners, coupon discounts, and afternoon happy hour specials created for you."
          />

          {loading ? (
            <div className="text-center py-20 text-[#C9A227] font-sans">
              Loading current offers...
            </div>
          ) : offers.length === 0 ? (
            <div className="text-center py-20 text-gray-500 font-sans">
              No promotions active at the moment. Please check back later.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {offers.map((offer) => (
                <Card key={offer.id} className="bg-[#141414] border-[#B8860B]/20 flex flex-col justify-between h-full group relative overflow-hidden">
                  <div className="absolute top-4 right-4 bg-[#C9A227] text-[#0A0A0A] p-2 flex items-center justify-center border border-[#B8860B]">
                    <Percent size={16} />
                  </div>

                  <div>
                    {/* Offer Image */}
                    <div className="w-full h-48 mb-6 overflow-hidden bg-[#0A0A0A] border-b border-[#B8860B]/10">
                      <img 
                        src={offer.image_url || 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop'} 
                        alt={offer.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="px-2">
                      <h3 className="font-serif font-bold text-2xl text-[#F5F1E8] mb-3 group-hover:text-[#C9A227] transition-colors">
                        {offer.title}
                      </h3>
                      <p className="text-xs text-gray-400 font-sans leading-relaxed mb-6">
                        {offer.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-2 pt-4 border-t border-[#B8860B]/10 flex items-center justify-between mt-auto">
                    <span className="text-[10px] text-gray-500 flex items-center gap-1.5 font-sans">
                      <Calendar size={12} /> Live Coupon
                    </span>
                    <a href={getWhatsAppClaimLink(offer.title)} target="_blank" rel="noopener noreferrer">
                      <Button variant="primary" size="sm" className="px-4 py-2 text-xs">
                        Claim on WhatsApp
                      </Button>
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
