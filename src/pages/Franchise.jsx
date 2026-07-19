import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { FranchiseInquiryForm } from '../components/forms/FranchiseInquiryForm';
import { Card } from '../components/ui/Card';
import { SEO } from '../seo/SEO';
import { DollarSign, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';

export default function Franchise() {
  const steps = [
    { title: 'Inquiry Form', desc: 'Submit details about your background and capital.' },
    { title: 'Telephonic Discussion', desc: 'Our expansion desk will verify location feasibility.' },
    { title: 'Site Inspection', desc: 'Physical audit of the high street store location.' },
    { title: 'Franchise Agreement', desc: 'Signing the document and locking raw spices supply.' },
    { title: 'Grand Launch', desc: 'Kitchen training, SOP setups and marketing push.' }
  ];

  const highlights = [
    {
      icon: <DollarSign className="text-[#C9A227] w-6 h-6" />,
      title: 'High ROI Margin',
      desc: 'Biryani is one of the highest margin food categories in India with extremely high volume repeat metrics.'
    },
    {
      icon: <ShieldCheck className="text-[#C9A227] w-6 h-6" />,
      title: 'Consistent Raw Spices',
      desc: 'All main spices are blended at our mother kitchen in Hyderabad and shipped to lock in identical taste.'
    },
    {
      icon: <Heart className="text-[#C9A227] w-6 h-6" />,
      title: 'Comprehensive Setup SOP',
      desc: 'Operational training, chef recruitments, POS configuration, online aggregator listings support.'
    },
    {
      icon: <Award className="text-[#C9A227] w-6 h-6" />,
      title: 'Proven Brand Trust',
      desc: 'Clean brand image, trusted hygiene certifications, standard customer loyalty programs.'
    }
  ];

  return (
    <>
      <SEO 
        title="Franchise & Partnership Opportunities — Zaikedar Hyderabadi"
        description="Become a franchise partner with Zaikedar Hyderabadi. Explore investment details, high margins, setup support, and apply today."
      />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <SectionHeading 
            title="Franchise Partnerships" 
            eyebrow="Expand With Us"
            description="Bring Zaikedar Hyderabadi to your city and tap into India's massive premium fast-casual biryani market."
          />

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
            {/* Left Column: Details & benefits */}
            <div className="flex flex-col justify-start">
              <h3 className="font-serif font-bold text-3xl text-[#C9A227] mb-6 uppercase tracking-wide">
                Why Partner with Us?
              </h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed mb-10">
                Zaikedar Hyderabadi delivers a premium fine-dining taste at a scaleable fast-casual operations cost. We have built robust frameworks that allow our partners to run high-profit margins with strict quality assurance.
              </p>

              {/* Benefit Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                {highlights.map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-3 p-4 bg-[#141414] border border-[#B8860B]/10">
                    <div className="p-2 border border-[#B8860B]/30 bg-[#0A0A0A] w-fit">
                      {item.icon}
                    </div>
                    <h4 className="font-serif font-bold text-lg text-[#F5F1E8]">
                      {item.title}
                    </h4>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* Requirements summary card */}
              <Card className="bg-[#141414] border-[#C9A227]/30 p-6 flex flex-col gap-4">
                <h4 className="font-serif font-bold text-lg text-[#C9A227] uppercase tracking-wider">
                  Indicative Partner Requirements
                </h4>
                <ul className="font-sans text-xs text-gray-400 flex flex-col gap-3">
                  <li className="flex justify-between border-b border-[#B8860B]/10 pb-2">
                    <span>Required Area</span>
                    <span className="text-[#F5F1E8] font-semibold">300 - 800 Sq. Ft.</span>
                  </li>
                  <li className="flex justify-between border-b border-[#B8860B]/10 pb-2">
                    <span>Investment Capital Range</span>
                    <span className="text-[#F5F1E8] font-semibold">₹15 Lakhs - ₹30 Lakhs</span>
                  </li>
                  <li className="flex justify-between border-b border-[#B8860B]/10 pb-2">
                    <span>Store Type</span>
                    <span className="text-[#F5F1E8] font-semibold">QSR / Takeaway / Dine-in</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Agreement Term</span>
                    <span className="text-[#F5F1E8] font-semibold">5 Years (Renewable)</span>
                  </li>
                </ul>
              </Card>
            </div>

            {/* Right Column: Submission Form */}
            <div>
              <FranchiseInquiryForm />
            </div>
          </div>

          {/* Stepper Timeline */}
          <div className="pt-16 border-t border-[#B8860B]/10">
            <SectionHeading 
              title="Our Franchise Launch Process" 
              eyebrow="Timeline Roadmap"
              description="A clear, structured plan to take your outlet from a simple idea to a successful grand opening."
            />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mt-12">
              {steps.map((s, idx) => (
                <div key={idx} className="relative flex flex-col items-center text-center p-6 bg-[#141414] border border-[#B8860B]/15">
                  <div className="absolute -top-4 bg-[#C9A227] text-[#0A0A0A] font-serif font-bold text-lg w-8 h-8 flex items-center justify-center border border-[#B8860B]">
                    {idx + 1}
                  </div>
                  <h4 className="font-serif font-bold text-base text-[#F5F1E8] mt-4 mb-2">{s.title}</h4>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">{s.desc}</p>
                  
                  {idx < 4 && (
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 hidden md:block text-[#C9A227]">
                      <ArrowRight size={18} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
