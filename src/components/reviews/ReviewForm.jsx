import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { supabase } from '../../lib/supabaseClient';
import { Button } from '../ui/Button';
import { StarRating } from '../ui/StarRating';
import { X, Upload } from 'lucide-react';

export function ReviewForm({ onReviewSubmitted }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [branches, setBranches] = useState([]);
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [filteredBranches, setFilteredBranches] = useState([]);
  
  const [ratings, setRatings] = useState({
    taste: 5,
    staff_behaviour: 5,
    hygiene: 5,
    service_speed: 5,
    ambience: 5,
    packaging: 5,
    value_for_money: 5,
  });

  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  const categories = ['Biryani', 'Cold Coffee', 'Maggie', 'Fries', 'Combos', 'Other Items'];

  const ratingCategories = [
    { key: 'taste', label: 'Taste & Quality' },
    { key: 'staff_behaviour', label: 'Staff Behaviour' },
    { key: 'hygiene', label: 'Hygiene & Cleanliness' },
    { key: 'service_speed', label: 'Service Speed' },
    { key: 'ambience', label: 'Ambience & Dining Experience' },
    { key: 'packaging', label: 'Packaging Quality' },
    { key: 'value_for_money', label: 'Value for Money' },
  ];

  useEffect(() => {
    async function loadBranches() {
      try {
        const { data } = await supabase.from('branches').select('*');
        if (data && data.length > 0) {
          setBranches(data);
          const distinctCities = [...new Set(data.map(b => b.city))];
          setCities(distinctCities);
        }
      } catch (e) {
        // fail silent
      }
    }
    loadBranches();
  }, []);

  useEffect(() => {
    if (selectedCity) {
      setFilteredBranches(branches.filter(b => b.city === selectedCity));
    } else {
      setFilteredBranches([]);
    }
  }, [selectedCity, branches]);

  const handleRatingChange = (key, val) => {
    setRatings(prev => ({ ...prev, [key]: val }));
  };

  const handleImageChange = async (e) => {
    const files = Array.from(e.target.files);
    if (images.length + files.length > 3) {
      alert("You can upload a maximum of 3 images.");
      return;
    }

    setUploading(true);
    const newImageUrls = [];

    for (const file of files) {
      try {
        // Compress/resize locally or generate static file placeholder path
        // In real Supabase, we would upload to a bucket 'reviews'
        // For local simulation, we convert to base64 so it can be previewed/stored immediately
        const reader = new FileReader();
        const base64Promise = new Promise((resolve) => {
          reader.onload = (event) => resolve(event.target.result);
          reader.readAsDataURL(file);
        });
        const base64Data = await base64Promise;
        newImageUrls.push(base64Data);
      } catch (err) {
        console.error("Image read error", err);
      }
    }

    setImages(prev => [...prev, ...newImageUrls]);
    setUploading(false);
  };

  const removeImage = (index) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data) => {
    setSubmitLoading(true);
    setFeedback({ type: '', message: '' });

    // Calculate overall rating
    const subRatingsList = Object.values(ratings);
    const overallRating = (subRatingsList.reduce((sum, r) => sum + r, 0) / subRatingsList.length).toFixed(2);

    try {
      const reviewPayload = {
        customer_name: data.customer_name,
        branch_id: data.branch_id || null,
        city: selectedCity,
        product_category: data.product_category,
        taste_rating: ratings.taste,
        staff_behaviour_rating: ratings.staff_behaviour,
        hygiene_rating: ratings.hygiene,
        service_speed_rating: ratings.service_speed,
        ambience_rating: ratings.ambience,
        packaging_rating: ratings.packaging,
        value_for_money_rating: ratings.value_for_money,
        overall_rating: parseFloat(overallRating),
        review_text: data.review_text,
        image_urls: images,
        status: 'pending',
        featured: false,
      };

      const { error } = await supabase
        .from('reviews')
        .insert([reviewPayload]);

      if (error) throw error;

      setFeedback({
        type: 'success',
        message: 'Thank you! Your review is under moderation and will appear shortly.'
      });
      
      reset();
      setImages([]);
      setRatings({
        taste: 5,
        staff_behaviour: 5,
        hygiene: 5,
        service_speed: 5,
        ambience: 5,
        packaging: 5,
        value_for_money: 5,
      });

      if (onReviewSubmitted) onReviewSubmitted();
    } catch (e) {
      setFeedback({
        type: 'error',
        message: e.message || 'Error submitting review. Please check connection and try again.'
      });
    } finally {
      setSubmitLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-[#141414] border border-[#B8860B]/20 p-6 md:p-8 flex flex-col gap-6 w-full max-w-2xl mx-auto">
      <div>
        <h3 className="font-serif font-bold text-2xl text-[#F5F1E8] mb-2 uppercase tracking-wide">Share Your Experience</h3>
        <p className="text-xs text-gray-400 font-sans">We value your review. It helps our staff improve hygiene, speed, and dining hospitality.</p>
      </div>

      {feedback.message && (
        <div className={`p-4 border text-xs font-sans ${
          feedback.type === 'success' ? 'bg-[#C9A227]/10 border-[#C9A227] text-[#C9A227]' : 'bg-red-950/40 border-red-700 text-red-200'
        }`}>
          {feedback.message}
        </div>
      )}

      {/* Customer Name */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Your Name <span className="text-[#C9A227]">*</span>
        </label>
        <input 
          type="text" 
          placeholder="Enter your name"
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
          {...register('customer_name', { required: 'Name is required' })}
        />
        {errors.customer_name && <span className="text-xs text-red-400 mt-1 font-sans">{errors.customer_name.message}</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* City Select */}
        <div className="flex flex-col">
          <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
            Select City <span className="text-[#C9A227]">*</span>
          </label>
          <select 
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
            required
          >
            <option value="">Choose City</option>
            {cities.length > 0 ? (
              cities.map(c => <option key={c} value={c}>{c}</option>)
            ) : (
              <option value="Hyderabad">Hyderabad</option>
            )}
          </select>
        </div>

        {/* Branch Select */}
        <div className="flex flex-col">
          <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
            Select Branch <span className="text-[#C9A227]">*</span>
          </label>
          <select 
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
            {...register('branch_id', { required: 'Please specify the dining branch' })}
          >
            <option value="">Choose Branch</option>
            {filteredBranches.length > 0 ? (
              filteredBranches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)
            ) : (
              <>
                <option value="9be482ea-20f7-4ebc-bd24-9b5cf44e0573">Banjara Hills Royal</option>
                <option value="5be482ea-20f7-4ebc-bd24-9b5cf44e0574">Gachibowli Express</option>
              </>
            )}
          </select>
          {errors.branch_id && <span className="text-xs text-red-400 mt-1 font-sans">{errors.branch_id.message}</span>}
        </div>
      </div>

      {/* Product Category */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Core Product Category Ordered <span className="text-[#C9A227]">*</span>
        </label>
        <select 
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
          {...register('product_category', { required: 'Please specify the main dish category' })}
        >
          <option value="">Choose Product Category</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.product_category && <span className="text-xs text-red-400 mt-1 font-sans">{errors.product_category.message}</span>}
      </div>

      {/* Sub Ratings Panel */}
      <div className="border border-[#B8860B]/20 p-4 bg-[#0A0A0A] flex flex-col gap-4">
        <h4 className="font-serif font-bold text-base text-[#C9A227] uppercase tracking-wide border-b border-[#B8860B]/10 pb-2">
          Rate Dining Parameters
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ratingCategories.map((c) => (
            <div key={c.key} className="flex items-center justify-between gap-4 py-1">
              <span className="font-sans text-xs text-gray-300">{c.label}</span>
              <StarRating 
                rating={ratings[c.key]} 
                onChange={(val) => handleRatingChange(c.key, val)}
                readOnly={false} 
                size={18}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Review Text */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Review Comments <span className="text-[#C9A227]">*</span>
        </label>
        <textarea 
          rows="4"
          placeholder="Share your detailed feedback on food flavor, hospitality, or hygiene..."
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] resize-none"
          {...register('review_text', { required: 'Please tell us about your experience' })}
        />
        {errors.review_text && <span className="text-xs text-red-400 mt-1 font-sans">{errors.review_text.message}</span>}
      </div>

      {/* Image Upload */}
      <div className="flex flex-col gap-3">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 font-semibold">
          Attach Photos (Max 3)
        </label>
        
        {/* Upload Button */}
        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2 bg-[#0A0A0A] border border-[#B8860B]/30 hover:border-[#C9A227] text-gray-400 hover:text-[#C9A227] px-4 py-3 text-xs uppercase tracking-wider font-semibold font-sans cursor-pointer transition-colors">
            <Upload size={16} />
            Choose File
            <input 
              type="file" 
              multiple 
              accept="image/*" 
              className="hidden" 
              onChange={handleImageChange}
              disabled={uploading}
            />
          </label>
          {uploading && <span className="text-xs text-gray-500 font-sans">Uploading...</span>}
        </div>

        {/* Preview Container */}
        {images.length > 0 && (
          <div className="flex gap-4 mt-2">
            {images.map((img, idx) => (
              <div key={idx} className="relative w-20 h-20 border border-[#B8860B]/30 bg-[#0A0A0A] p-1">
                <img src={img} alt="Preview" className="w-full h-full object-cover" />
                <button 
                  type="button" 
                  onClick={() => removeImage(idx)}
                  className="absolute -top-2 -right-2 bg-red-900 border border-red-700 text-white rounded-full p-0.5 hover:bg-red-950 focus:outline-none"
                >
                  <X size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <Button 
        type="submit" 
        variant="primary" 
        size="md" 
        disabled={submitLoading || uploading}
        className="w-full mt-4"
      >
        {submitLoading ? 'Submitting Review...' : 'Submit Moderated Review'}
      </Button>
    </form>
  );
}
