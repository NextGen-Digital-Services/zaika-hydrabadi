import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ReviewForm } from '../components/reviews/ReviewForm';
import { ReviewCard } from '../components/reviews/ReviewCard';
import { ReviewFilters } from '../components/reviews/ReviewFilters';
import { AverageRatingSummary } from '../components/reviews/AverageRatingSummary';
import { Button } from '../components/ui/Button';
import { SEO } from '../seo/SEO';

export default function Reviews() {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);

  const [filters, setFilters] = useState({
    city: '',
    branch_id: '',
    product_category: '',
    sort: 'recent'
  });

  const mockReviews = [
    {
      id: 'rev-1',
      customer_name: 'Farhan Akhtar',
      city: 'Hyderabad',
      product_category: 'Biryani',
      taste_rating: 5,
      staff_behaviour_rating: 5,
      hygiene_rating: 5,
      service_speed_rating: 5,
      ambience_rating: 5,
      packaging_rating: 5,
      value_for_money_rating: 5,
      overall_rating: 5.0,
      review_text: 'The mutton biryani here is truly nizami. The meat falls off the bone and the spices are perfectly balanced. Five stars!',
      image_urls: [],
      featured: true,
      created_at: new Date().toISOString()
    },
    {
      id: 'rev-2',
      customer_name: 'Ayesha Khan',
      city: 'Hyderabad',
      product_category: 'Cold Coffee',
      taste_rating: 5,
      staff_behaviour_rating: 5,
      hygiene_rating: 5,
      service_speed_rating: 4,
      ambience_rating: 5,
      packaging_rating: 5,
      value_for_money_rating: 5,
      overall_rating: 4.8,
      review_text: 'Zaikedar Cold Coffee is an absolute game-changer. Coupled with Cheese Maggie, it\'s my favorite weekend evening order!',
      image_urls: [],
      featured: true,
      created_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 'rev-3',
      customer_name: 'Vikram Reddy',
      city: 'Hyderabad',
      product_category: 'Combos',
      taste_rating: 5,
      staff_behaviour_rating: 4,
      hygiene_rating: 5,
      service_speed_rating: 4,
      ambience_rating: 4,
      packaging_rating: 5,
      value_for_money_rating: 5,
      overall_rating: 4.5,
      review_text: 'Excellent packaging and hygiene standard. The food arrived piping hot via their delivery coordinator. Highly recommended for combos!',
      image_urls: [],
      featured: false,
      created_at: new Date(Date.now() - 172800000).toISOString()
    }
  ];

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('status', 'approved');

      if (data && data.length > 0) {
        setReviews(data);
      } else {
        setReviews(mockReviews);
      }
    } catch (e) {
      setReviews(mockReviews);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    let result = [...reviews];

    // Filter by City
    if (filters.city) {
      result = result.filter(r => r.city === filters.city);
    }

    // Filter by Branch
    if (filters.branch_id) {
      result = result.filter(r => r.branch_id === filters.branch_id);
    }

    // Filter by Product Category
    if (filters.product_category) {
      result = result.filter(r => r.product_category === filters.product_category);
    }

    // Sort Logic: Featured first, then sort selection
    result.sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;

      if (filters.sort === 'recent') {
        return new Date(b.created_at) - new Date(a.created_at);
      } else if (filters.sort === 'highest') {
        return b.overall_rating - a.overall_rating;
      } else if (filters.sort === 'lowest') {
        return a.overall_rating - b.overall_rating;
      }
      return 0;
    });

    setFilteredReviews(result);
  }, [filters, reviews]);

  return (
    <>
      <SEO 
        title="Guest Reviews & Ratings — Zaikedar Hyderabadi"
        description="Read what our diners say about Zaikedar Hyderabadi biryanis and cold brews. Leave your own authenticated parameter ratings."
      />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12 text-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
            <SectionHeading 
              title="Guest Feedback Hub" 
              eyebrow="Reputation Engine"
              description="Browse authenticated parameter-wise ratings from diners or register your own dining experience."
              align="left"
              className="mb-0"
            />
            <Button 
              variant={showForm ? 'outline' : 'primary'} 
              size="md" 
              onClick={() => setShowForm(!showForm)}
              className="shrink-0"
            >
              {showForm ? 'Close Form' : 'Write a Review'}
            </Button>
          </div>

          {/* Collapsible Form */}
          {showForm && (
            <div className="mb-16">
              <ReviewForm onReviewSubmitted={() => {
                fetchReviews();
                setShowForm(false);
              }} />
            </div>
          )}

          {/* Average Rating Summary */}
          <AverageRatingSummary reviews={reviews} />

          {/* Filters */}
          <ReviewFilters filters={filters} onFilterChange={setFilters} />

          {/* Reviews Grid */}
          {loading ? (
            <div className="text-center py-20 text-[#C9A227] font-sans">
              Loading reviews database...
            </div>
          ) : filteredReviews.length === 0 ? (
            <div className="text-center py-20 text-gray-500 font-sans">
              No matching reviews found. Be the first to write a review!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
