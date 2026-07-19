import React from 'react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Card } from '../components/ui/Card';
import { SEO } from '../seo/SEO';
import { Award, Compass, Heart, Users } from 'lucide-react';

export default function About() {
  const timeline = [
    { year: '2014', title: 'The Royal Awakening', desc: 'Opened our first tiny kitchen in Hyderabad with a single copper degh, serving traditional Nizami Biryani.' },
    { year: '2018', title: 'Spice Standardization', desc: 'Established our centralized blending hub to package spices without losing flavor integrity.' },
    { year: '2021', title: 'IT Corridor Expansion', desc: 'Launched Gachibowli Express Hub catering to IT professionals and corporate gatherings.' },
    { year: '2024', title: 'Franchise Roadmap', desc: 'Created our structural franchise partner system to bring authentic taste to cities across India.' }
  ];

  const values = [
    {
      icon: <Award className="text-[#C9A227] w-6 h-6" />,
      title: 'Ancestral Recipes',
      desc: 'We follow traditional formulas recorded in Mughal and Nizami royal culinary scriptures, preserving the core spice combinations.'
    },
    {
      icon: <Compass className="text-[#C9A227] w-6 h-6" />,
      title: 'Small Batch Dum Cooked',
      desc: 'Every degh of biryani is slow-cooked over firewood embers. We never pre-cook or flash-heat our core grain layer.'
    },
    {
      icon: <Heart className="text-[#C9A227] w-6 h-6" />,
      title: 'Raw Integrity',
      desc: 'Zero chemical food colorings, zero synthetic flavor enhancers. Pure Kashmiri saffron, organic cow ghee, and hand-ground cardamoms.'
    },
    {
      icon: <Users className="text-[#C9A227] w-6 h-6" />,
      title: 'Warm Hospitality',
      desc: 'Hyderabadi dining is defined by a culture of generous hospitality (Mehmaan-Nawazi). We treat every guest with royal respect.'
    }
  ];

  return (
    <>
      <SEO 
        title="Our Heritage & Legacy — Zaikedar Hyderabadi"
        description="Learn about Zaikedar Hyderabadi's journey, heritage dum-pukht recipes, founder's message, and core culinary principles."
      />
      <div className="min-h-screen bg-[#0A0A0A] py-20 px-6 md:px-12 text-[#F5F1E8]">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <SectionHeading 
            title="The Legacy of Authentic Spices" 
            eyebrow="Our History"
            description="Preserving the ancestral culinary arts of Hyderabadi kitchens and delivering them with modern hospitality standards."
          />

          {/* Founder Quote Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="relative">
              <div className="border border-[#B8860B]/30 p-2 bg-[#141414]">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop" 
                  alt="Traditional Cooking Pot" 
                  className="w-full h-[450px] object-cover filter sepia grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <span className="text-[#C9A227] font-sans font-semibold text-xs tracking-wider uppercase mb-2">Founder's Mission</span>
              <h3 className="font-serif font-bold text-3xl text-[#F5F1E8] mb-6 uppercase tracking-wide">
                "We don't sell fast food, we preserve local history."
              </h3>
              <p className="font-sans text-sm text-gray-400 leading-relaxed mb-6">
                Hyderabadi cuisine is a fine art. The precise timing at which the steam (dum) is released, the grain density of basmati, and the fat-to-meat ratio of lamb are factors that require decades of experience to master.
              </p>
              <p className="font-sans text-sm text-gray-400 leading-relaxed mb-6">
                At Zaikedar Hyderabadi, we reject modern automated machines that boil rice in bulk. Our chefs are trained to smell the steam coming off the copper lid, knowing the exact second the meat is perfectly tenderized. That is our oath of authenticity.
              </p>
              <div className="border-l-2 border-[#C9A227] pl-4 py-1">
                <span className="font-serif font-bold text-lg text-[#C9A227] block">Nawab Zaheeruddin Ahmad</span>
                <span className="font-sans text-xs text-gray-500 uppercase tracking-widest">Master Chef & Founder</span>
              </div>
            </div>
          </div>

          {/* Values Grid */}
          <div className="py-16 border-t border-[#B8860B]/10">
            <SectionHeading 
              title="Our Royal Principles" 
              eyebrow="Core Values"
              description="A commitment to cleanliness, raw ingredient purity, and customer hospitality."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((v, idx) => (
                <Card key={idx} className="bg-[#141414] border-[#B8860B]/15 p-6 flex flex-col gap-4">
                  <div className="p-3 border border-[#B8860B]/30 bg-[#0A0A0A] w-fit">
                    {v.icon}
                  </div>
                  <h4 className="font-serif font-bold text-lg text-[#F5F1E8]">
                    {v.title}
                  </h4>
                  <p className="text-xs text-gray-400 font-sans leading-relaxed">
                    {v.desc}
                  </p>
                </Card>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div className="py-16 border-t border-[#B8860B]/10">
            <SectionHeading 
              title="The Timeline of Flavor" 
              eyebrow="Our Journey"
              description="From a single charcoal cooker to premium locations and franchise opportunities across India."
            />

            <div className="flex flex-col gap-8 mt-12 max-w-4xl mx-auto">
              {timeline.map((item, idx) => (
                <div key={idx} className="flex flex-col md:flex-row gap-6 md:gap-12 items-start relative pb-8 border-b border-[#B8860B]/10 last:border-b-0">
                  <div className="font-serif font-bold text-4xl text-[#C9A227] shrink-0 md:w-32">
                    {item.year}
                  </div>
                  <div>
                    <h4 className="font-serif font-bold text-xl text-[#F5F1E8] mb-2">{item.title}</h4>
                    <p className="text-xs text-gray-400 font-sans leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
