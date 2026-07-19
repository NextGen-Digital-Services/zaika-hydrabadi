import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Check, X, Star, Calendar, Trash2 } from 'lucide-react';

export function AdminReviewModeration() {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('pending'); // pending, approved, rejected

  // Filter states
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const cities = ['Hyderabad'];
  const categories = ['Biryani', 'Cold Coffee', 'Maggie', 'Fries', 'Combos', 'Other Items'];

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('reviews')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) {
        setReviews(data);
        const distinctCities = [...new Set(data.map(r => r.city).filter(Boolean))];
        // Merge with existing
        if (distinctCities.length > 0) {
          // update cities list if any
        }
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  useEffect(() => {
    let result = reviews.filter(r => r.status === activeTab);

    if (selectedCity) {
      result = result.filter(r => r.city === selectedCity);
    }

    if (selectedCategory) {
      result = result.filter(r => r.product_category === selectedCategory);
    }

    setFilteredReviews(result);
  }, [reviews, activeTab, selectedCity, selectedCategory]);

  const updateStatus = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;
      fetchReviews();
    } catch (err) {
      alert("Status update failed: " + err.message);
    }
  };

  const toggleFeatured = async (id, currentVal) => {
    try {
      const { error } = await supabase
        .from('reviews')
        .update({ featured: !currentVal })
        .eq('id', id);

      if (error) throw error;
      fetchReviews();
    } catch (err) {
      alert("Featured toggle failed: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to permanently delete this review from the system?")) return;
    try {
      const { error } = await supabase
        .from('reviews')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchReviews();
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div>
        <h2 className="text-3xl font-serif font-bold text-[#F5F1E8] mb-1 uppercase tracking-wide">
          Review Moderation Hub
        </h2>
        <p className="text-xs text-gray-400">Moderate customer ratings. Only approved items appear on the public page.</p>
      </div>

      {/* Tabs Menu */}
      <div className="flex gap-4 border-b border-[#B8860B]/10 pb-1">
        {['pending', 'approved', 'rejected'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 font-semibold uppercase tracking-widest text-xs border-b-2 transition-all ${
              activeTab === tab 
                ? 'text-[#C9A227] border-[#C9A227]' 
                : 'text-gray-500 border-transparent hover:text-gray-300'
            }`}
          >
            {tab} Reviews ({reviews.filter(r => r.status === tab).length})
          </button>
        ))}
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-[#141414] border border-[#B8860B]/15 p-4 text-xs">
        <div className="flex flex-col">
          <label className="text-[10px] uppercase tracking-wider text-gray-500 mb-1.5 font-semibold">City Filter</label>
          <select 
            value={selectedCity} 
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-xs text-[#F5F1E8] focus:outline-none"
          >
            <option value="">All Cities</option>
            <option value="Hyderabad">Hyderabad</option>
          </select>
        </div>

        <div className="flex flex-col">
          <label className="text-[10px] uppercase tracking-wider text-gray-500 mb-1.5 font-semibold">Category Filter</label>
          <select 
            value={selectedCategory} 
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-xs text-[#F5F1E8] focus:outline-none"
          >
            <option value="">All Categories</option>
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Table grid listing */}
      {loading ? (
        <div className="text-center py-20 text-[#C9A227]">Loading reviews...</div>
      ) : filteredReviews.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No reviews found under this view tab.</div>
      ) : (
        <div className="flex flex-col gap-6">
          {filteredReviews.map((rev) => (
            <Card key={rev.id} className="bg-[#141414] border-[#B8860B]/15 p-6 flex flex-col justify-between" hoverEffect={false}>
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                <div>
                  <h4 className="font-serif font-bold text-lg text-[#F5F1E8]">{rev.customer_name}</h4>
                  <p className="text-[10px] text-gray-500 mt-1 font-sans">
                    {rev.city} Branch · Ordered: {rev.product_category} · {new Date(rev.created_at).toLocaleDateString('en-IN')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-serif font-bold text-lg text-[#C9A227]">{rev.overall_rating} ★</span>
                  <span className="text-[10px] text-gray-500 font-sans">Overall Rating</span>
                </div>
              </div>

              {/* Review Text comment */}
              <p className="text-xs text-gray-300 font-sans italic leading-relaxed mb-6 bg-[#0A0A0A] p-4 border border-[#B8860B]/10">
                "{rev.review_text}"
              </p>

              {/* Attached Photos */}
              {rev.image_urls && rev.image_urls.length > 0 && (
                <div className="flex gap-2 mb-6">
                  {rev.image_urls.map((img, idx) => (
                    <a key={idx} href={img} target="_blank" rel="noopener noreferrer" className="w-16 h-16 border border-[#B8860B]/20 bg-[#0A0A0A] p-0.5 overflow-hidden block">
                      <img src={img} alt="User Uploaded" className="w-full h-full object-cover" />
                    </a>
                  ))}
                </div>
              )}

              {/* Moderation Controls Footer */}
              <div className="border-t border-[#B8860B]/10 pt-4 flex flex-wrap items-center justify-between gap-4 mt-auto">
                <div className="flex gap-2">
                  {activeTab !== 'approved' && (
                    <button 
                      onClick={() => updateStatus(rev.id, 'approved')}
                      className="flex items-center gap-1 text-xs uppercase tracking-wider font-semibold font-sans px-3 py-1.5 bg-green-950/20 text-green-500 border border-green-900/30 hover:border-green-600 transition-colors"
                    >
                      <Check size={14} /> Approve
                    </button>
                  )}
                  {activeTab !== 'rejected' && (
                    <button 
                      onClick={() => updateStatus(rev.id, 'rejected')}
                      className="flex items-center gap-1 text-xs uppercase tracking-wider font-semibold font-sans px-3 py-1.5 bg-red-950/20 text-red-400 border border-red-900/30 hover:border-red-600 transition-colors"
                    >
                      <X size={14} /> Reject
                    </button>
                  )}
                  <button 
                    onClick={() => handleDelete(rev.id)}
                    className="flex items-center gap-1 text-xs uppercase tracking-wider font-semibold font-sans px-3 py-1.5 border border-red-950 text-red-500 hover:bg-red-950 transition-colors"
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>

                {activeTab === 'approved' && (
                  <button 
                    onClick={() => toggleFeatured(rev.id, rev.featured)}
                    className={`flex items-center gap-1 text-xs uppercase tracking-wider font-semibold font-sans px-3 py-1.5 border transition-all ${
                      rev.featured 
                        ? 'bg-[#C9A227] text-[#0A0A0A] border-[#C9A227]' 
                        : 'bg-transparent text-gray-400 border-[#B8860B]/30 hover:border-[#C9A227] hover:text-[#C9A227]'
                    }`}
                  >
                    <Star size={14} className={rev.featured ? 'fill-[#0A0A0A]' : ''} />
                    {rev.featured ? 'Featured' : 'Pin to Home'}
                  </button>
                )}
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
