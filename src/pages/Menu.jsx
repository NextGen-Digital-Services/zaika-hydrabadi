import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { SectionHeading } from '../components/ui/SectionHeading';
import { MenuCategoryTabs } from '../components/menu/MenuCategoryTabs';
import { MenuItemCard } from '../components/menu/MenuItemCard';
import { SEO } from '../seo/SEO';

export default function Menu() {
  const [items, setItems] = useState([]);
  const [categories, setCategories] = useState(['All Items', 'Biryani', 'Cold Coffee', 'Maggie', 'Fries', 'Combos', 'Other Items']);
  const [activeCategory, setActiveCategory] = useState('All Items');
  const [loading, setLoading] = useState(true);

  const mockMenuItems = [
    {
      id: 'menu-1',
      name: 'Nizami Dum Biryani (Chicken)',
      category: 'Biryani',
      description: 'Traditional long grain basmati rice layered with premium chicken cooked under dum with Nizami spices.',
      price: 299,
      image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
      is_veg: false,
    },
    {
      id: 'menu-2',
      name: 'Royal Mutton Dum Biryani',
      category: 'Biryani',
      description: 'A heritage recipe featuring tender mutton marinated in yogurt and spices, slow-cooked in dum style.',
      price: 399,
      image_url: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=800&auto=format&fit=crop',
      is_veg: false,
    },
    {
      id: 'menu-3',
      name: 'Zaikedar Veg Dum Biryani',
      category: 'Biryani',
      description: 'A rich combination of aromatic basmati rice and fresh garden vegetables slow cooked with traditional herbs.',
      price: 249,
      image_url: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop',
      is_veg: true,
    },
    {
      id: 'menu-4',
      name: 'Signature Cold Brew Coffee',
      category: 'Cold Coffee',
      description: 'Rich, creamy and perfectly brewed house espresso blended with chilled milk and premium vanilla cream.',
      price: 149,
      image_url: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=800&auto=format&fit=crop',
      is_veg: true,
    },
    {
      id: 'menu-5',
      name: 'Cheese Masala Maggie',
      category: 'Maggie',
      description: 'Everyone\'s favorite comfort noodles tossed with butter, special house spices, and a layer of molten cheddar.',
      price: 119,
      image_url: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?q=80&w=800&auto=format&fit=crop',
      is_veg: true,
    },
    {
      id: 'menu-6',
      name: 'Peri Peri Masala Fries',
      category: 'Fries',
      description: 'Crispy golden potato fries seasoned with a spicy and tangy house peri peri spice mix.',
      price: 129,
      image_url: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop',
      is_veg: true,
    },
    {
      id: 'menu-7',
      name: 'Royal Biryani Combo',
      category: 'Combos',
      description: 'Chicken Dum Biryani + Cold Coffee + Peri Peri Fries. The ultimate royal feast.',
      price: 499,
      image_url: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800&auto=format&fit=crop',
      is_veg: false,
    }
  ];

  useEffect(() => {
    async function fetchMenuItems() {
      try {
        const { data, error } = await supabase
          .from('menu_items')
          .select('*')
          .eq('is_available', true);
        
        if (data && data.length > 0) {
          setItems(data);
        } else {
          setItems(mockMenuItems);
        }
      } catch (e) {
        setItems(mockMenuItems);
      } finally {
        setLoading(false);
      }
    }
    fetchMenuItems();
  }, []);

  const filteredItems = activeCategory === 'All Items'
    ? items
    : items.filter(item => item.category === activeCategory);

  return (
    <>
      <SEO 
        title="Royal Signature Menu — Zaikedar Hyderabadi"
        description="Browse our culinary collection of slow-cooked dum biryanis, cold coffees, cheese maggie, peri peri fries, and budget combos."
      />
      <div className="flex flex-col min-h-screen bg-[#0A0A0A]">
        {/* Banner Section */}
        <div className="relative py-24 bg-[#141414] border-b border-[#B8860B]/10 text-center flex flex-col items-center justify-center px-6">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center opacity-10 pointer-events-none" />
          <SectionHeading 
            title="The Royal Menu" 
            eyebrow="Culinary Selections"
            description="Explore our traditional recipes passed down through generations, cooked in small batches to guarantee royal flavor."
          />
        </div>

        {/* Sticky tabs filter */}
        <MenuCategoryTabs 
          categories={categories}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />

        {/* Menu Grid */}
        <div className="max-w-7xl mx-auto py-16 px-6 md:px-12 w-full flex-grow">
          {loading ? (
            <div className="flex justify-center items-center py-20 text-[#C9A227]">
              <span>Preparing the Royal Feast...</span>
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="text-center py-20 text-gray-500 font-sans">
              No signature dishes found under this category.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
