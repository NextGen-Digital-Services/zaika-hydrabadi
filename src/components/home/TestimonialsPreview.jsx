import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabaseClient';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';
import { StarRating } from '../ui/StarRating';
import { Quote } from 'lucide-react';

export function TestimonialsPreview() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  const mockTestimonials = [
    {
      id: 'test-1',
      customer_name: 'Farhan Akhtar',
      quote: 'The mutton biryani here is truly nizami. The meat falls off the bone and the spices are perfectly balanced. Five stars!',
      designation: 'Local Guide',
      rating: 5
    },
    {
      id: 'test-2',
      customer_name: 'Ayesha Khan',
      quote: 'Zaikedar Cold Coffee is an absolute game-changer. Coupled with Cheese Maggie, it\'s my favorite weekend evening order!',
      designation: 'Food Vlogger',
      rating: 5
    },
    {
      id: 'test-3',
      customer_name: 'Vikram Reddy',
      quote: 'Excellent packaging and hygiene standard. The food arrived piping hot via their delivery coordinator. Highly recommended for combos!',
      designation: 'Corporate Manager',
      rating: 5
    }
  ];

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        // Query featured reviews first
        const { data: reviewsData } = await supabase
          .from('reviews')
          .select('id, customer_name, review_text, overall_rating, city')
          .eq('status', 'approved')
          .eq('featured', true)
          .limit(3);

        if (reviewsData && reviewsData.length > 0) {
          const mapped = reviewsData.map(r => ({
            id: r.id,
            customer_name: r.customer_name,
            quote: r.review_text,
            designation: `${r.city} Guest`,
            rating: Math.round(parseFloat(r.overall_rating))
          }));
          setTestimonials(mapped);
        } else {
          // fallback to testimonials table
          const { data: testData } = await supabase
            .from('testimonials')
            .select('*')
            .limit(3);

          if (testData && testData.length > 0) {
            setTestimonials(testData);
          } else {
            setTestimonials(mockTestimonials);
          }
        }
      } catch (e) {
        setTestimonials(mockTestimonials);
      } finally {
        setLoading(false);
      }
    }
    fetchTestimonials();
  }, []);

  return (
    <section className="py-20 md:py-28 bg-[#0A0A0A] border-t border-[#B8860B]/10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading 
          title="What Our Royal Guests Say"
          eyebrow="Guest Testimonials"
          description="True words of appreciation from customers who appreciate Nizam craftsmanship and taste authenticity."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {testimonials.map((t) => (
            <Card key={t.id} className="bg-[#141414] border-[#B8860B]/20 p-8 flex flex-col justify-between h-full relative group">
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#C9A227]/10" />
              
              <div>
                <StarRating rating={t.rating} readOnly={true} size={16} className="mb-4" />
                <p className="text-sm text-gray-300 font-sans italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex flex-col gap-1 border-t border-[#B8860B]/10 pt-4 mt-auto">
                <span className="font-serif font-bold text-base text-[#C9A227]">
                  {t.customer_name}
                </span>
                <span className="text-[10px] uppercase font-sans tracking-widest text-gray-500">
                  {t.designation || 'Verified Guest'}
                </span>
              </div>
            </Card>
          ))}
        </div>

        <div className="flex justify-center">
          <Link to="/reviews">
            <Button variant="outline" size="md">
              View All Reviews
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
