import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { supabase } from '../../lib/supabaseClient';
import { Button } from '../ui/Button';

export function ContactForm() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const onSubmit = async (data) => {
    setLoading(true);
    setErrorMessage('');
    
    try {
      const { error } = await supabase
        .from('contact_inquiries')
        .insert([
          {
            name: data.name,
            phone: data.phone,
            email: data.email,
            subject: data.subject,
            message: data.message,
            status: 'New'
          }
        ]);

      if (error) throw error;
      setSuccess(true);
      reset();
    } catch (e) {
      setErrorMessage(e.message || 'Failed to submit message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="bg-[#141414] border border-[#C9A227] p-8 text-center flex flex-col items-center">
        <h3 className="font-serif font-bold text-2xl text-[#C9A227] mb-3">Message Sent</h3>
        <p className="text-sm font-sans text-gray-300 leading-relaxed max-w-md mb-6">
          Thank you for reaching out to Zaikedar Hyderabadi. Your inquiry has been registered. Our hospitality desk will get in touch with you shortly.
        </p>
        <Button variant="outline" size="sm" onClick={() => setSuccess(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-[#141414] border border-[#B8860B]/20 p-6 md:p-8 flex flex-col gap-6">
      <h3 className="font-serif font-bold text-2xl text-[#F5F1E8] mb-2 uppercase tracking-wide">
        Send Us a Message
      </h3>

      {errorMessage && (
        <div className="bg-red-950/50 border border-red-700 p-4 text-xs font-sans text-red-200">
          {errorMessage}
        </div>
      )}

      {/* Name */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Name <span className="text-[#C9A227]">*</span>
        </label>
        <input 
          type="text" 
          placeholder="Enter your name"
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
          {...register('name', { required: 'Name is required' })}
        />
        {errors.name && <span className="text-xs text-red-400 mt-1 font-sans">{errors.name.message}</span>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

        {/* Phone */}
        <div className="flex flex-col">
          <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
            Phone Number
          </label>
          <input 
            type="tel" 
            placeholder="Mobile number (optional)"
            className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
            {...register('phone')}
          />
        </div>
      </div>

      {/* Subject */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Subject <span className="text-[#C9A227]">*</span>
        </label>
        <input 
          type="text" 
          placeholder="Topic of discussion"
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors"
          {...register('subject', { required: 'Subject is required' })}
        />
        {errors.subject && <span className="text-xs text-red-400 mt-1 font-sans">{errors.subject.message}</span>}
      </div>

      {/* Message */}
      <div className="flex flex-col">
        <label className="font-sans text-xs uppercase tracking-wider text-gray-300 mb-2 font-semibold">
          Message Description <span className="text-[#C9A227]">*</span>
        </label>
        <textarea 
          rows="5"
          placeholder="Describe your inquiry or table reservation request..."
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227] transition-colors resize-none"
          {...register('message', { required: 'Message body description is required' })}
        />
        {errors.message && <span className="text-xs text-red-400 mt-1 font-sans">{errors.message.message}</span>}
      </div>

      <Button 
        type="submit" 
        variant="primary" 
        size="md" 
        disabled={loading}
        className="w-full mt-4"
      >
        {loading ? 'Sending Message...' : 'Send Message'}
      </Button>
    </form>
  );
}
