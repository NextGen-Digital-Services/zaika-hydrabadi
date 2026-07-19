import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Plus, Trash2, X } from 'lucide-react';

export function AdminGallery() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);

  // Form states
  const [formData, setFormData] = useState({
    image_url: '',
    tag: 'Food',
    caption: '',
  });

  const tags = ['Ambience', 'Food', 'Events', 'Branches'];

  const fetchImages = async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('gallery_images')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setImages(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleInputChange = (key, val) => {
    setFormData(prev => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { error } = await supabase
        .from('gallery_images')
        .insert([formData]);

      if (error) throw error;
      setShowModal(false);
      fetchImages();
    } catch (err) {
      alert("Error adding image: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this photo from the gallery?")) return;
    try {
      const { error } = await supabase
        .from('gallery_images')
        .delete()
        .eq('id', id);

      if (error) throw error;
      fetchImages();
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#F5F1E8] mb-1 uppercase tracking-wide">
            Gallery Management
          </h2>
          <p className="text-xs text-gray-400">Add or remove restaurant interior, food presentation, and catering photos.</p>
        </div>
        <Button variant="primary" size="sm" onClick={() => setShowModal(true)} className="flex items-center gap-2">
          <Plus size={16} /> Add Photo
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#C9A227]">Loading photos grid...</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {images.map((img) => (
            <div key={img.id} className="relative aspect-square border border-[#B8860B]/20 bg-[#141414] p-1.5 flex flex-col justify-between group">
              <img src={img.image_url} alt="" className="w-full h-[75%] object-cover" />
              <div className="flex items-center justify-between mt-2 px-1 text-[10px] text-gray-400 font-sans">
                <span className="text-[#C9A227] font-semibold">{img.tag}</span>
                <button 
                  onClick={() => handleDelete(img.id)}
                  className="text-red-500 hover:text-red-400 focus:outline-none"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Photo Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#0A0A0A]/90 flex items-center justify-center p-4">
          <Card className="bg-[#141414] border-[#C9A227]/50 max-w-md w-full p-6 relative animate-fade-in" hoverEffect={false}>
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#C9A227] focus:outline-none"
            >
              <X size={24} />
            </button>

            <h3 className="font-serif font-bold text-2xl text-[#C9A227] border-b border-[#B8860B]/10 pb-2 uppercase tracking-wide mb-6">
              Add Photo to Gallery
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Image URL */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Image URL *</label>
                <input 
                  type="url" 
                  value={formData.image_url}
                  onChange={(e) => handleInputChange('image_url', e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                  required
                />
              </div>

              {/* Tag Selector */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Photo Category Tag *</label>
                <select 
                  value={formData.tag}
                  onChange={(e) => handleInputChange('tag', e.target.value)}
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                >
                  {tags.map(tag => <option key={tag} value={tag}>{tag}</option>)}
                </select>
              </div>

              {/* Caption */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Caption / Label</label>
                <input 
                  type="text" 
                  value={formData.caption}
                  onChange={(e) => handleInputChange('caption', e.target.value)}
                  placeholder="e.g. Signature Nizami Dum Biryani pot"
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                />
              </div>

              <Button type="submit" variant="primary" size="sm" className="w-full mt-2">
                Register Photo
              </Button>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
