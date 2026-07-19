import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Hero } from '../components/home/Hero';
import { SignatureDishes } from '../components/home/SignatureDishes';
import { AboutTeaser } from '../components/home/AboutTeaser';
import { OffersStrip } from '../components/home/OffersStrip';
import { TestimonialsPreview } from '../components/home/TestimonialsPreview';
import { FranchiseCTA } from '../components/home/FranchiseCTA';
import { SEO } from '../seo/SEO';

export default function Home() {
  const [settings, setSettings] = useState(null);

  useEffect(() => {
    async function fetchSettings() {
      try {
        const { data, error } = await supabase
          .from('site_settings')
          .select('*')
          .eq('key', 'homepage')
          .single();
        
        if (data && data.value) {
          setSettings(data.value);
        }
      } catch (e) {
        // ignore fallback is handled in components
      }
    }
    fetchSettings();
  }, []);

  return (
    <>
      <SEO 
        title="Zaikedar Hyderabadi — Asli Zaika, Royal Andaaz | Premium Biryani & Dining"
        description="Experience the true richness of royal Nizami dum biryani and curated fast-casual Indian classics. Order via WhatsApp or view franchises."
      />
      <div className="flex flex-col min-h-screen">
        <Hero 
          headline={settings?.hero_headline} 
          subheadline={settings?.hero_subheadline} 
        />
        <AboutTeaser />
        <SignatureDishes />
        <OffersStrip />
        <TestimonialsPreview />
        <FranchiseCTA />
      </div>
    </>
  );
}
