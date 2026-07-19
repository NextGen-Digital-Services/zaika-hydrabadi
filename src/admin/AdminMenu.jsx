import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Plus, Edit2, Trash2, X, Leaf, Flame } from 'lucide-react';

export function AdminMenu() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  
  // Form states
  const [formData, setFormData] = useState({
    name: '',
    category: 'Biryani',
    description: '',
    price: '',
    image_url: '',
    is_veg: true,
    is_available: true,
  });

  const categories = ['Biryani', 'Cold Coffee', 'Maggie', 'Fries', 'Combos', 'Other Items'];

  const fetchItems = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('menu_items')
        .select('*')
        .order('category', { ascending: true })
        .order('name', { ascending: true });

      if (data) setItems(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openAddModal = () => {
    setEditingItem(null);
    setFormData({
      name: '',
      category: 'Biryani',
      description: '',
      price: '',
      image_url: '',
      is_veg: true,
      is_available: true,
    });
    setShowModal(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      description: item.description || '',
      price: item.price,
      image_url: item.image_url || '',
      is_veg: item.is_veg,
      is_available: item.is_available,
    });
    setShowModal(true);
  };

  const handleInputChange = (key, val) => {
    setFormData(prev => ({ ...prev, [key]: val }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      category: formData.category,
      description: formData.description,
      price: parseFloat(formData.price),
      image_url: formData.image_url,
      is_veg: formData.is_veg,
      is_available: formData.is_available,
    };

    try {
      if (editingItem) {
        // Edit
        const { error } = await supabase
          .from('menu_items')
          .update(payload)
          .eq('id', editingItem.id);
        if (error) throw error;
      } else {
        // Create
        const { error } = await supabase
          .from('menu_items')
          .insert([payload]);
        if (error) throw error;
      }
      setShowModal(false);
      fetchItems();
    } catch (err) {
      alert("Error saving item: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this menu dish?")) return;
    try {
      const { error } = await supabase
        .from('menu_items')
        .delete()
        .eq('id', id);
      if (error) throw error;
      fetchItems();
    } catch (err) {
      alert("Delete failed: " + err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-serif font-bold text-[#F5F1E8] mb-1 uppercase tracking-wide">
            Signature Menu CRUD
          </h2>
          <p className="text-xs text-gray-400">Manage dishes, price points, dietary specifications, and online inventory.</p>
        </div>
        <Button variant="primary" size="sm" onClick={openAddModal} className="flex items-center gap-2">
          <Plus size={16} /> Add Dish
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#C9A227]">Loading dishes list...</div>
      ) : (
        <Card className="bg-[#141414] border-[#B8860B]/15 overflow-x-auto p-0" hoverEffect={false}>
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="border-b border-[#B8860B]/20 text-[#C9A227] uppercase tracking-wider text-[10px] font-semibold">
                <th className="p-4">Dish Details</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Type</th>
                <th className="p-4">Stock Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id} className="border-b border-[#B8860B]/10 hover:bg-[#0A0A0A]/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-4">
                      {item.image_url && (
                        <img src={item.image_url} alt="" className="w-10 h-10 object-cover border border-[#B8860B]/20" />
                      )}
                      <div>
                        <span className="font-serif font-bold text-[#F5F1E8] text-sm block">{item.name}</span>
                        <span className="text-xs text-gray-500 line-clamp-1 max-w-xs">{item.description}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-gray-300">{item.category}</td>
                  <td className="p-4 font-semibold text-[#C9A227]">₹{item.price}</td>
                  <td className="p-4">
                    {item.is_veg ? (
                      <span className="flex items-center gap-1.5 text-green-500 font-semibold"><Leaf size={14} /> Veg</span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-[#C9A227] font-semibold"><Flame size={14} /> Non-Veg</span>
                    )}
                  </td>
                  <td className="p-4">
                    {item.is_available ? (
                      <span className="px-2 py-0.5 bg-[#C9A227]/10 text-[#C9A227] border border-[#C9A227]/30 text-[10px] uppercase font-bold">In Stock</span>
                    ) : (
                      <span className="px-2 py-0.5 bg-red-950/20 text-red-400 border border-red-900/30 text-[10px] uppercase font-bold">Sold Out</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex gap-2 justify-end">
                      <button 
                        onClick={() => openEditModal(item)}
                        className="p-2 border border-[#B8860B]/20 text-gray-400 hover:text-[#C9A227] hover:border-[#C9A227] transition-all"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button 
                        onClick={() => handleDelete(item.id)}
                        className="p-2 border border-red-900/30 text-red-500 hover:text-red-400 hover:border-red-600 transition-all"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-[#0A0A0A]/90 flex items-center justify-center p-4">
          <Card className="bg-[#141414] border-[#C9A227]/50 max-w-lg w-full p-6 md:p-8 flex flex-col gap-6 relative" hoverEffect={false}>
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-[#C9A227] focus:outline-none"
            >
              <X size={24} />
            </button>

            <h3 className="font-serif font-bold text-2xl text-[#C9A227] border-b border-[#B8860B]/10 pb-2 uppercase tracking-wide">
              {editingItem ? 'Modify Dish Specifications' : 'Insert Royal Dish'}
            </h3>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Dish Name *</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g. Nizami Chicken Dum Biryani"
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Category */}
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Category *</label>
                  <select 
                    value={formData.category}
                    onChange={(e) => handleInputChange('category', e.target.value)}
                    className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                  >
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                {/* Price */}
                <div className="flex flex-col">
                  <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Price (INR) *</label>
                  <input 
                    type="number" 
                    value={formData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                    placeholder="299"
                    className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Description</label>
                <textarea 
                  rows="3"
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  placeholder="Briefly describe raw spices, meats used..."
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227] resize-none"
                />
              </div>

              {/* Image URL */}
              <div className="flex flex-col">
                <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-1.5 font-semibold">Image Link URL</label>
                <input 
                  type="url" 
                  value={formData.image_url}
                  onChange={(e) => handleInputChange('image_url', e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
                />
              </div>

              {/* Toggles */}
              <div className="flex items-center justify-between border-t border-[#B8860B]/10 pt-4">
                <div className="flex items-center gap-4">
                  <label className="flex items-center gap-2 cursor-pointer font-sans text-xs text-gray-300 font-semibold select-none">
                    <input 
                      type="checkbox" 
                      checked={formData.is_veg}
                      onChange={(e) => handleInputChange('is_veg', e.target.checked)}
                      className="accent-[#C9A227]"
                    />
                    Is Vegetarian
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer font-sans text-xs text-gray-300 font-semibold select-none">
                    <input 
                      type="checkbox" 
                      checked={formData.is_available}
                      onChange={(e) => handleInputChange('is_available', e.target.checked)}
                      className="accent-[#C9A227]"
                    />
                    Available / In Stock
                  </label>
                </div>

                <Button type="submit" variant="primary" size="sm">
                  {editingItem ? 'Save Specifications' : 'Register Dish'}
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
