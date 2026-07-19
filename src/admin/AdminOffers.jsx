import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Plus, Edit2, Trash2, X, ToggleLeft, ToggleRight } from 'lucide-react';

export function AdminOffers() {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);

  // Form states
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    image_url: '',
    is_active: true,
  });

  const fetchOffers = async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('offers')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setOffers(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOffers();
  }, []);

  const openAddModal = () => {
    setEditingOffer(null);
    setFormData({
      title: '',
      description: '',
      image_url: '',
      is_active: true,
    });
    setShowModal(true);
  };

  const openEditModal = (offer) => {
    setEditingOffer(offer);
    setFormData({
      title: offer.title,
      description: offer.description,
      image_url: offer.image_url || '',
      is_active: offer.is_active,
    });
    setShowModal(true);
  };

  const handleInputChange = (key, val) => {
    setFormData(prev => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      title: formData.title,
      description: formData.description,
      image_url: formData.image_url,
      is_active: formData.is_active,
    };

    try {
      if (editingOffer) {
        const { error } = await supabase
          .from('offers')
          .update(payload)
          .eq('id', editingOffer.id);
        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('offers')
          .insert([payload]);
        if (error) throw error;
      }
      setShowModal(false);
      fetchOffers();
    } catch (err) {
      alert("Error saving offer: " + err.message);
    }
  };

  const toggleActive = async (id, currentVal) => {
    try {
      const { error } = await supabase
        .from('offers')
        .update({ is_active: !currentVal })
        .eq('id', id);
      if (error) throw error;
      fetchOffers();
    } catch (e) {
      alert(e.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this offer card?")) return;
    try {
      const { error } = await supabase
        .from('offers')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchOffers();
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#F5F1E8] mb-1 uppercase tracking-wide">
            Offers & Coupons
          </h2>
          <p className="text-xs text-gray-400">Add active promotional banners, happy hour codes and dynamic flyers.</p>
        </div>
        <Button variant="primary" size="sm" onClick={openAddModal} className="flex items-center gap-2">
          <Plus size={16} /> Add Offer
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#C9A227]">Loading offers...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer) => (
            <Card key={offer.id} className="bg-[#141414] border-[#B8860B]/20 p-5 flex flex-col justify-between group" hoverEffect={false}>
              <div className="flex gap-4">
                {offer.image_url && (
                  <img src={offer.image_url} alt="" className="w-24 h-20 object-cover border border-[#B8860B]/15" />
                )}
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#F5F1E8] mb-1">{offer.title}</h3>
                  <p className="text-xs text-gray-400 font-sans line-clamp-2 leading-relaxed">{offer.description}</p>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[#B8860B]/10 pt-4 mt-6">
                {/* Active Toggle */}
                <button 
                  onClick={() => toggleActive(offer.id, offer.is_active)}
                  className="flex items-center gap-2 font-sans text-xs text-gray-400 hover:text-[#C9A227] font-semibold"
                >
                  {offer.is_active ? (
                    <>
                      <ToggleRight size={22} className="text-[#C9A227]" /> Active / Live
                    </>
                  ) : (
                    <>
                      <ToggleLeft size={22} className="text-gray-600" /> Inactive / Paused
                    </>
                  )}
                </button>

                <div className="flex gap-2">
                  <button 
                    onClick={() => openEditModal(offer)}
                    className="p-2 border border-[#B8860B]/20 text-gray-400 hover:text-[#C9A227] hover:border-[#C9A227] transition-all"
                  >
                    <Edit2 size={12} />
                  </button>
                  <button 
                    onClick={() => handleDelete(offer.id)}
                    className="p-2 border border-red-900/30 text-red-500 hover:text-red-400 hover:border-red-600 transition-all"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Modal */}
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
              {editingOffer ? 'Edit Promotion details' : 'Create Offer Promo'}
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Title */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Offer Title *</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="e.g. Flat 15% OFF on first order"
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                  required
                />
              </div>

              {/* Description */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Description *</label>
                <textarea 
                  rows="3"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Coupon eligibility rules..."
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227] resize-none"
                  required
                />
              </div>

              {/* Image URL */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Banner Image URL</label>
                <input 
                  type="url" 
                  value={formData.image_url}
                  onChange={(e) => handleInputChange('image_url', e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                />
              </div>

              <div className="flex items-center justify-between border-t border-[#B8860B]/10 pt-4">
                <label className="flex items-center gap-2 cursor-pointer font-sans text-xs text-gray-300 font-semibold select-none">
                  <input 
                    type="checkbox" 
                    checked={formData.is_active}
                    onChange={(e) => handleInputChange('is_active', e.target.checked)}
                    className="accent-[#C9A227]"
                  />
                  Mark Active / Publish Immediately
                </label>

                <Button type="submit" variant="primary" size="sm">
                  Save Offer
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
