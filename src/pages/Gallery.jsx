import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GalleryGrid } from '../components/gallery/GalleryGrid';
import { SEO } from '../seo/SEO';

export default function Gallery() {
  return (
    <>
      <SEO 
        title="Royal Ambience & Food Gallery — Zaikedar Hyderabadi"
        description="Take a visual tour of Zaikedar Hyderabadi. View the royal fine dining interiors, Dum Biryani preparation, and private catering events."
      />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="The Royal Gallery" 
            eyebrow="Visual Feast"
            description="A curated look into our heritage kitchen preparation, royal interior themes, special branch openings, and catering celebrations."
          />
          <GalleryGrid />
        </div>
      </div>
    </>
  );
}
