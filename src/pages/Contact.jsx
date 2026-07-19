import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { ContactForm } from '../components/forms/ContactForm';
import { SEO } from '../seo/SEO';
import { Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

export default function Contact() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  const mockBranches = [
    {
      id: 'branch-1',
      name: 'Banjara Hills Royal (Flagship)',
      city: 'Hyderabad',
      address: '12, Royal Plaza, Banjara Hills, Hyderabad, 500034',
      phone: '+91 99999 99999',
      map_link: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3807.0396001099684!2d78.44183861530965!3d17.410313988065094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97475f5b5f25%3A0xd64fae1ff26543b5!2sBanjara%20Hills%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1658145238201!5m2!1sen!2sin'
    },
    {
      id: 'branch-2',
      name: 'Gachibowli Express Hub',
      city: 'Hyderabad',
      address: 'Shop 4, IT Corridor Main Road, Gachibowli, Hyderabad, 500032',
      phone: '+91 99999 88888',
      map_link: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.7413697967916!2d78.34440861530985!3d17.424227388057276!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb93f27effffff%3A0x6337af7a1db39cf4!2sGachibowli%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1658145290920!5m2!1sen!2sin'
    }
  ];

  useEffect(() => {
    async function fetchBranches() {
      try {
        const { data } = await supabase
          .from('branches')
          .select('*');

        if (data && data.length > 0) {
          setBranches(data);
        } else {
          setBranches(mockBranches);
        }
      } catch (e) {
        setBranches(mockBranches);
      } finally {
        setLoading(false);
      }
    }
    fetchBranches();
  }, []);

  return (
    <>
      <SEO 
        title="Contact & Location Details — Zaikedar Hyderabadi"
        description="Find a Zaikedar Hyderabadi branch near you. Get directions, phone numbers, opening hours, or drop us a message."
      />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading 
            title="Locate & Contact Us" 
            eyebrow="Get In Touch"
            description="Visit one of our branches for physical fine dining, order takeaway, or send table booking requests."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Column: Branch info and maps */}
            <div className="flex flex-col gap-8">
              {loading ? (
                <div className="text-[#C9A227] font-sans">Locating branches...</div>
              ) : (
                branches.map((b) => (
                  <Card key={b.id} className="bg-[#141414] border-[#B8860B]/20 p-6 flex flex-col gap-6 group">
                    <div>
                      <h3 className="font-serif font-bold text-2xl text-[#C9A227] mb-2 uppercase tracking-wide">
                        {b.name}
                      </h3>
                      <p className="text-xs uppercase font-sans tracking-widest text-gray-500 mb-4">{b.city} Branch</p>
                      
                      <div className="flex flex-col gap-3 font-sans text-sm text-gray-400">
                        <div className="flex gap-3 items-start">
                          <MapPin size={18} className="text-[#C9A227] shrink-0 mt-0.5" />
                          <span>{b.address}</span>
                        </div>
                        <div className="flex gap-3 items-center">
                          <Phone size={18} className="text-[#C9A227] shrink-0" />
                          <a href={`tel:${b.phone.replace(/\s+/g, '')}`} className="hover:text-[#C9A227] transition-colors">{b.phone}</a>
                        </div>
                      </div>
                    </div>

                    {/* Google Map iframe */}
                    {b.map_link && (
                      <div className="w-full h-64 border border-[#B8860B]/10 overflow-hidden">
                        <iframe 
                          title={`${b.name} Location Map`}
                          src={b.map_link} 
                          width="100%" 
                          height="100%" 
                          style={{ border: 0 }} 
                          allowFullScreen="" 
                          loading="lazy" 
                          referrerPolicy="no-referrer-when-downgrade"
                          className="filter grayscale contrast-125"
                        />
                      </div>
                    )}
                  </Card>
                ))
              )}
            </div>

            {/* Right Column: Contact form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
