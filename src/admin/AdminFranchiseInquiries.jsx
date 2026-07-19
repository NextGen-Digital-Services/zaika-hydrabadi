import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Card } from '../components/ui/Card';

export function AdminFranchiseInquiries() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('franchise_inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setLeads(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  const updateLeadStatus = async (id, newStatus) => {
    try {
      const { error } = await supabase
        .from('franchise_inquiries')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;
      fetchLeads();
    } catch (err) {
      alert("Status change error: " + err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div>
        <h2 className="text-3xl font-serif font-bold text-[#F5F1E8] mb-1 uppercase tracking-wide">
          Franchise Leads Pipeline
        </h2>
        <p className="text-xs text-gray-400">Track and filter investor applications. Change pipeline stages as discussions progress.</p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#C9A227]">Loading franchise leads...</div>
      ) : leads.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No franchise inquiry applications registered yet.</div>
      ) : (
        <Card className="bg-[#141414] border-[#B8860B]/15 overflow-x-auto p-0" hoverEffect={false}>
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="border-b border-[#B8860B]/20 text-[#C9A227] uppercase tracking-wider text-[10px] font-semibold">
                <th className="p-4">Applicant</th>
                <th className="p-4">Contact Detail</th>
                <th className="p-4">Location Preference</th>
                <th className="p-4">Capital Range</th>
                <th className="p-4">Pipeline Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id} className="border-b border-[#B8860B]/10 hover:bg-[#0A0A0A]/50 transition-colors">
                  <td className="p-4">
                    <span className="font-serif font-bold text-sm block text-[#F5F1E8]">{lead.name}</span>
                    <span className="text-[10px] text-gray-500 line-clamp-1">{lead.message}</span>
                  </td>
                  <td className="p-4 text-gray-300 font-sans">
                    <span className="block">{lead.phone}</span>
                    <span className="block text-[10px] text-gray-500">{lead.email}</span>
                  </td>
                  <td className="p-4 text-gray-300 font-sans">
                    <span className="block">{lead.city}</span>
                    <span className="block text-[10px] text-gray-500">{lead.preferred_location || 'General'}</span>
                  </td>
                  <td className="p-4 text-[#C9A227] font-semibold">{lead.investment_capacity}</td>
                  <td className="p-4">
                    <select
                      value={lead.status}
                      onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                      className={`px-2 py-1 text-xs border rounded-none focus:outline-none bg-[#0A0A0A] font-semibold ${
                        lead.status === 'New' ? 'text-[#C9A227] border-[#C9A227]/30' :
                        lead.status === 'Contacted' ? 'text-blue-400 border-blue-900/30' :
                        lead.status === 'Qualified' ? 'text-green-500 border-green-900/30' :
                        'text-gray-500 border-gray-900'
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="p-4 text-xs text-gray-500">
                    {new Date(lead.created_at).toLocaleDateString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
    </div>
  );
}
