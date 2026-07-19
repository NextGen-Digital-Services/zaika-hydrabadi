import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SEO } from '../seo/SEO';

export default function PrivacyPolicy() {
  return (
    <>
      <SEO title="Privacy Policy — Zaikedar Hyderabadi" description="Privacy policy and data collection disclaimers for Zaikedar Hyderabadi." />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12 text-[#F5F1E8] font-sans">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Privacy Policy" eyebrow="Legal Policies" align="left" />
          
          <div className="flex flex-col gap-6 text-sm text-gray-400 leading-relaxed">
            <p><strong>Effective Date: July 19, 2026</strong></p>
            <p>Zaikedar Hyderabadi ("we", "our", or "us") operates the website and reservation panels. This document explains our protocols regarding the collection, usage, and safety of data when you fill out contact forms, franchise registrations, or review submissions.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">1. Information We Collect</h3>
            <p>We process standard contact details including Name, Email address, Phone number, City, and Investment specifications strictly when voluntarily submitted through our client-side forms. In our review systems, overall ratings, comments, and uploaded images are collected and stored.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">2. Use of Information</h3>
            <p>All data is processed to manage franchise registrations, resolve customer hospitality contact inquiries, and moderate user ratings. Publicly approved reviews surface your name and review comments, but hide personal identifiers like phone numbers or emails.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">3. Cookies & Analytical Platforms</h3>
            <p>Our website wires Google Analytics (GA4) placeholders to track anonymized session metadata to analyze user conversion parameters. We do not sell or lease user information to third-party marketing networks.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">4. Security of Data</h3>
            <p>Our database relies on Supabase security filters and row-level parameters. However, please remember that no transmission method over the internet is completely safe.</p>
          </div>
        </div>
      </div>
    </>
  );
}
