import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SEO } from '../seo/SEO';

export default function TermsAndConditions() {
  return (
    <>
      <SEO title="Terms & Conditions — Zaikedar Hyderabadi" description="Terms of service and website usage policy for Zaikedar Hyderabadi." />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12 text-[#F5F1E8] font-sans">
        <div className="max-w-4xl mx-auto">
          <SectionHeading title="Terms & Conditions" eyebrow="Legal Policies" align="left" />
          
          <div className="flex flex-col gap-6 text-sm text-gray-400 leading-relaxed">
            <p><strong>Effective Date: July 19, 2026</strong></p>
            <p>Welcome to Zaikedar Hyderabadi. By entering this website, you agree to comply with our Terms & Conditions. If you disagree with any terms, please exit the site.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">1. Intellectual Property</h3>
            <p>All brand content, Nizami illustrations, menus, design components, and codebase files are the exclusive property of Zaikedar Hyderabadi. No copying or duplication is authorized without written permission.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">2. Review System Ownership</h3>
            <p>When you submit a moderated review on our portal, you grant us an infinite, royalty-free license to use, display, or edit the text and images on our Home feed, social accounts, or marketing brochures.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">3. Franchise Disclaimers</h3>
            <p>Any budget projections, space layouts, ROI metrics, or franchise details on this website are purely indicative and do not constitute a binding financial promise. Final agreements are subject to physical verification and customized legal contracts.</p>
            
            <h3 className="font-serif font-bold text-xl text-[#C9A227] mt-4 uppercase">4. Liability Limitations</h3>
            <p>We are not liable for any direct or indirect damage arising from your access to, or inability to access, our menu coordinates or order routing links.</p>
          </div>
        </div>
      </div>
    </>
  );
}
