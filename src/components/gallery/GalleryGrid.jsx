import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';
import { Card } from '../ui/Card';
import { SectionHeading } from '../ui/SectionHeading';
import { X } from 'lucide-react';

export function GalleryGrid() {
  const [images, setImages] = useState([]);
  const [activeTag, setActiveTag] = useState('All');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [loading, setLoading] = useState(true);

  const tags = ['All', 'Ambience', 'Food', 'Events', 'Branches'];

  const mockImages = [
    {
      id: 'gal-1',
      image_url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop',
      tag: 'Ambience',
      caption: 'Royal Dining Lounge with Crystal Chandeliers'
    },
    {
      id: 'gal-2',
      image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
      tag: 'Food',
      caption: 'Nizami Dum Biryani Served in Hand-Made Clay Pots'
    },
    {
      id: 'gal-3',
      image_url: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=800&auto=format&fit=crop',
      tag: 'Ambience',
      caption: 'Cosy Booths and Elegant Table Settings'
    },
    {
      id: 'gal-4',
      image_url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop',
      tag: 'Food',
      caption: 'Special Curry Combos and Fresh Appetizers'
    },
    {
      id: 'gal-5',
      image_url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop',
      tag: 'Events',
      caption: 'Exclusive Nizami Feast Wedding Event Catering'
    },
    {
      id: 'gal-6',
      image_url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop',
      tag: 'Branches',
      caption: 'Grand Entrance of our Banjara Hills Royal Branch'
    }
  ];

  useEffect(() => {
    async function fetchImages() {
      try {
        const { data } = await supabase
          .from('gallery_images')
          .select('*');

        if (data && data.length > 0) {
          setImages(data);
        } else {
          setImages(mockImages);
        }
      } catch (e) {
        setImages(mockImages);
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);

  const filteredImages = activeTag === 'All'
    ? images
    : images.filter(img => img.tag === activeTag);

  return (
    <div className="w-full">
      {/* Filters */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {tags.map((tag) => {
          const isActive = activeTag === tag;
          return (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-5 py-2 font-sans text-xs uppercase tracking-widest font-semibold border transition-all duration-300 ${
                isActive 
                  ? 'bg-[#C9A227] text-[#0A0A0A] border-[#C9A227]' 
                  : 'bg-[#141414] text-[#F5F1E8] border-[#B8860B]/20 hover:border-[#C9A227] hover:text-[#C9A227]'
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="text-center py-20 text-[#C9A227] font-sans">
          Loading Royal Gallery...
        </div>
      ) : filteredImages.length === 0 ? (
        <div className="text-center py-20 text-gray-500 font-sans">
          No images available under this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((img) => (
            <div 
              key={img.id}
              onClick={() => setLightboxImage(img)}
              className="relative aspect-square overflow-hidden bg-[#141414] border border-[#B8860B]/20 p-2 cursor-pointer group"
            >
              <img 
                src={img.image_url} 
                alt={img.caption || 'Zaikedar Hyderabadi Image'} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[#0A0A0A]/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 border border-[#C9A227]/50 m-2">
                <span className="text-[#C9A227] font-sans text-[10px] uppercase tracking-widest mb-1">{img.tag}</span>
                <p className="font-serif text-[#F5F1E8] text-base leading-tight font-bold">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-[#0A0A0A]/95 flex flex-col items-center justify-center p-4">
          <button 
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 text-[#F5F1E8] hover:text-[#C9A227] focus:outline-none transition-colors"
          >
            <X size={32} />
          </button>
          
          <div className="max-w-4xl max-h-[80vh] border border-[#B8860B]/30 p-2 bg-[#141414] mb-4">
            <img 
              src={lightboxImage.image_url} 
              alt={lightboxImage.caption} 
              className="max-w-full max-h-[70vh] object-contain"
            />
          </div>
          
          <div className="text-center max-w-xl">
            <span className="text-[#C9A227] font-sans text-xs uppercase tracking-widest mb-2 block">{lightboxImage.tag}</span>
            <h3 className="font-serif font-bold text-xl text-[#F5F1E8]">{lightboxImage.caption}</h3>
          </div>
        </div>
      )}
    </div>
  );
}
