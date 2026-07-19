import React, { useEffect, useState } from 'react';
import { supabase } from '../../lib/supabaseClient';

export function ReviewFilters({ 
  filters, 
  onFilterChange 
}) {
  const [branches, setBranches] = useState([]);
  const [cities, setCities] = useState([]);
  const [filteredBranches, setFilteredBranches] = useState([]);

  const categories = ['Biryani', 'Cold Coffee', 'Maggie', 'Fries', 'Combos', 'Other Items'];

  useEffect(() => {
    async function loadBranches() {
      try {
        const { data } = await supabase.from('branches').select('*');
        if (data && data.length > 0) {
          setBranches(data);
          const distinctCities = [...new Set(data.map(b => b.city))];
          setCities(distinctCities);
        }
      } catch (e) {
        // silent
      }
    }
    loadBranches();
  }, []);

  useEffect(() => {
    if (filters.city) {
      setFilteredBranches(branches.filter(b => b.city === filters.city));
    } else {
      setFilteredBranches(branches);
    }
  }, [filters.city, branches]);

  const handleChange = (key, value) => {
    onFilterChange({ ...filters, [key]: value });
  };

  return (
    <div className="bg-[#141414] border border-[#B8860B]/15 p-6 mb-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* City */}
      <div className="flex flex-col">
        <label className="font-sans text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">City</label>
        <select
          value={filters.city}
          onChange={(e) => {
            onFilterChange({ ...filters, city: e.target.value, branch_id: '' });
          }}
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-xs text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
        >
          <option value="">All Cities</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Branch */}
      <div className="flex flex-col">
        <label className="font-sans text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">Branch</label>
        <select
          value={filters.branch_id}
          onChange={(e) => handleChange('branch_id', e.target.value)}
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-xs text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
        >
          <option value="">All Branches</option>
          {filteredBranches.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </div>

      {/* Product Category */}
      <div className="flex flex-col">
        <label className="font-sans text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">Item Category</label>
        <select
          value={filters.product_category}
          onChange={(e) => handleChange('product_category', e.target.value)}
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-xs text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
        >
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Sort */}
      <div className="flex flex-col">
        <label className="font-sans text-[10px] uppercase tracking-wider text-gray-500 mb-2 font-semibold">Sort By</label>
        <select
          value={filters.sort}
          onChange={(e) => handleChange('sort', e.target.value)}
          className="bg-[#0A0A0A] border border-[#B8860B]/30 px-3 py-2 text-xs text-[#F5F1E8] font-sans focus:outline-none focus:border-[#C9A227]"
        >
          <option value="recent">Most Recent</option>
          <option value="highest">Highest Rating</option>
          <option value="lowest">Lowest Rating</option>
        </select>
      </div>
    </div>
  );
}
