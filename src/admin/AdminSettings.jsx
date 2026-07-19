import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

export function AdminSettings() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState('');

  const [formData, setFormData] = useState({
    hero_headline: '',
    hero_subheadline: '',
    about_teaser_story: '',
    contact_email: '',
    contact_phone: '',
  });

  useEffect(() => {
    async function loadSettings() {
      setLoading(true);
      try {
        const { data } = await supabase
          .from('site_settings')
          .select('*')
          .eq('key', 'homepage')
          .single();

        if (data && data.value) {
          setFormData(data.value);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleInputChange = (key, val) => {
    setFormData(prev => ({ ...prev, [key]: val }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback('');

    try {
      const { error } = await supabase
        .from('site_settings')
        .upsert({
          key: 'homepage',
          value: formData,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
      setFeedback('Copy changes saved and published successfully!');
    } catch (err) {
      setFeedback('Save error: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-[#C9A227] font-sans">Loading configuration...</div>;
  }

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div>
        <h2 className="text-3xl font-serif font-bold text-[#F5F1E8] mb-1 uppercase tracking-wide">
          Copy Content Settings
        </h2>
        <p className="text-xs text-gray-400">Edit sitewide headers, brand taglines, founders note and social indicators.</p>
      </div>

      {feedback && (
        <div className="p-4 border text-xs font-sans bg-[#C9A227]/10 border-[#C9A227] text-[#C9A227]">
          {feedback}
        </div>
      )}

      <Card className="bg-[#141414] border-[#B8860B]/15 p-6 md:p-8" hoverEffect={false}>
        <form onSubmit={handleSave} className="flex flex-col gap-6">
          
          {/* Hero Headline */}
          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">Hero Title Headline</label>
            <input 
              type="text" 
              value={formData.hero_headline}
              onChange={(e) => handleInputChange('hero_headline', e.target.value)}
              className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
              required
            />
          </div>

          {/* Hero Subheadline */}
          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">Hero Subtitle</label>
            <textarea 
              rows="3"
              value={formData.hero_subheadline}
              onChange={(e) => handleInputChange('hero_subheadline', e.target.value)}
              className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227] resize-none"
              required
            />
          </div>

          {/* About Teaser */}
          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">Legacy Story Teaser (Home Page)</label>
            <textarea 
              rows="4"
              value={formData.about_teaser_story}
              onChange={(e) => handleInputChange('about_teaser_story', e.target.value)}
              className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227] resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Email */}
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">Brand Inquiries Email</label>
              <input 
                type="email" 
                value={formData.contact_email}
                onChange={(e) => handleInputChange('contact_email', e.target.value)}
                className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                required
              />
            </div>

            {/* Contact Phone */}
            <div className="flex flex-col">
              <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">Customer Care Hotline</label>
              <input 
                type="text" 
                value={formData.contact_phone}
                onChange={(e) => handleInputChange('contact_phone', e.target.value)}
                className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                required
              />
            </div>
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            size="md" 
            className="w-full mt-4"
            disabled={saving}
          >
            {saving ? 'Publishing Updates...' : 'Publish Copy Changes'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
