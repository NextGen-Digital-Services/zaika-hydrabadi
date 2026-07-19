import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { supabase } from '../../lib/supabaseClient';
import { Button } from '../ui/Button';

export function FranchiseInquiryForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const investmentOptions = [
    '₹10 Lakhs - ₹15 Lakhs',
    '₹15 Lakhs - ₹25 Lakhs',
    '₹25 Lakhs - ₹40 Lakhs',
    '₹40 Lakhs+'
  ];

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      const { error } = await supabase
        .from('franchise_inquiries')
        .insert([
          {
            name: data.name,
            phone: data.phone,
            email: data.email,
            city: data.city,
            preferred_location: data.preferred_location,
            investment_capacity: data.investment_capacity,
            message: data.message,
            status: 'New'
          }
        ]);

      if (error) throw error;
      setSuccess(true);
      reset();
    } catch (e) {
      setErrorMessage(e.message || 'Failed to submit inquiry. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-[#141414] border border-[#C9A227] p-8 text-center flex flex-col items-center">
        <h3 className="font-serif font-bold text-2xl text-[#C9A227] mb-3">Inquiry Submitted Successfully</h3>
        <p className="text-sm font-sans text-gray-300 leading-relaxed max-w-md mb-6">
          Thank you for your interest in partnering with Zaikedar Hyderabadi. Our franchise expansion coordinators will review your details and connect with you within 24-48 business hours.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSuccess(false)}>
          Submit Another Inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-[#141414] border border-[#B8860B]/20 p-6 md:p-8 flex flex-col gap-6">
      <h3 className="font-serif font-bold text-2xl text-[#F5F1E8] mb-2 uppercase tracking-wide">
        Franchise Partnership Application
      </h3>
      <p className="text-xs text-gray-400 font-sans leading-relaxed mb-4">
        Fill out the registration details below. Fields marked with <span className="text-[#C9A227] font-semibold">*</span> are required.
      </p>

      {errorMessage && (
        <div className="bg-red-950/50 border border-red-700 p-4 text-xs font-sans text-red-200">
          {errorMessage}
        </div>
      )}

      {/* Name */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Full Name <span className="text-[#C9A227]">*</span>
        </label>
        <input 
          type="text" 
          placeholder="Enter your full name"
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
          {...register('name', { required: 'Full name is required' })}
        />
        {errors.name && <span className="text-xs text-red-400 mt-1 font-sans">{errors.name.message}</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Phone */}
        <div className="flex flex-col">
          <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
            Phone Number <span className="text-[#C9A227]">*</span>
          </label>
          <input 
            type="tel" 
            placeholder="10-digit mobile number"
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
            {...register('phone', { 
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{10}$/,
                message: 'Invalid 10-digit phone number'
              }
            })}
          />
          {errors.phone && <span className="text-xs text-red-400 mt-1 font-sans">{errors.phone.message}</span>}
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
            Email Address <span className="text-[#C9A227]">*</span>
          </label>
          <input 
            type="email" 
            placeholder="Enter your email address"
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
            {...register('email', { 
              required: 'Email address is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Invalid email address'
              }
            })}
          />
          {errors.email && <span className="text-xs text-red-400 mt-1 font-sans">{errors.email.message}</span>}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Target City */}
        <div className="flex flex-col">
          <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
            Target City <span className="text-[#C9A227]">*</span>
          </label>
          <input 
            type="text" 
            placeholder="e.g. Pune, Bangalore, Hyderabad"
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
            {...register('city', { required: 'City name is required' })}
          />
          {errors.city && <span className="text-xs text-red-400 mt-1 font-sans">{errors.city.message}</span>}
        </div>

        {/* Preferred Location */}
        <div className="flex flex-col">
          <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
            Preferred Location / Area
          </label>
          <input 
            type="text" 
            placeholder="e.g. Koramangala, Kothrud"
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
            {...register('preferred_location')}
          />
        </div>
      </div>

      {/* Investment Capacity */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Investment Capacity <span className="text-[#C9A227]">*</span>
        </label>
        <select 
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
          {...register('investment_capacity', { required: 'Investment capacity selection is required' })}
        >
          <option value="">Select your investment budget</option>
          {investmentOptions.map((opt) => (
            <option key={opt} value={opt} className="bg-[#0A0A0A] text-[#F5F1E8]">
              {opt}
            </option>
          ))}
        </select>
        {errors.investment_capacity && <span className="text-xs text-red-400 mt-1 font-sans">{errors.investment_capacity.message}</span>}
      </div>

      {/* Message */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Tell us about yourself & experience
        </label>
        <textarea 
          rows="4"
          placeholder="Brief details about your business background or questions..."
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors resize-none"
          {...register('message')}
        />
      </div>

      <Button 
        type="submit" 
        variant="primary" 
        size="md" 
        disabled={loading}
        className="w-full mt-4"
      >
        {loading ? 'Submitting Application...' : 'Submit Franchise Application'}
      </Button>
    </form>
  );
}
