import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import { Card } from '../components/ui/Card';

export function AdminContactInquiries() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const { data } = await supabase
        .from('contact_inquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (data) setMessages(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const toggleResolved = async (id, currentVal) => {
    const nextVal = currentVal === 'Resolved' ? 'New' : 'Resolved';
    try {
      const { error } = await supabase
        .from('contact_inquiries')
        .update({ status: nextVal })
        .eq('id', id);

      if (error) throw error;
      fetchMessages();
    } catch (err) {
      alert("Resolution toggle error: " + err.message);
    }
  };

  return (
    <div className="flex flex-col gap-6 font-sans">
      <div>
        <h2 className="text-3xl font-serif font-bold text-[#F5F1E8] mb-1 uppercase tracking-wide">
          Contact Messages Box
        </h2>
        <p className="text-xs text-gray-400">View customer questions, dining feedback, and table reservation submissions.</p>
      </div>

      {loading ? (
        <div className="text-center py-20 text-[#C9A227]">Loading messages...</div>
      ) : messages.length === 0 ? (
        <div className="text-center py-20 text-gray-500">No contact messages received.</div>
      ) : (
        <Card className="bg-[#141414] border-[#B8860B]/15 overflow-x-auto p-0" hoverEffect={false}>
          <table className="w-full text-left border-collapse text-xs md:text-sm">
            <thead>
              <tr className="border-b border-[#B8860B]/20 text-[#C9A227] uppercase tracking-wider text-[10px] font-semibold">
                <th className="p-4">Sender Info</th>
                <th className="p-4">Topic Subject</th>
                <th className="p-4">Message Comments</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((msg) => (
                <tr key={msg.id} className="border-b border-[#B8860B]/10 hover:bg-[#0A0A0A]/50 transition-colors">
                  <td className="p-4">
                    <span className="font-serif font-bold text-[#F5F1E8] text-sm block">{msg.name}</span>
                    <span className="text-[10px] text-gray-500 font-sans block">{msg.email}</span>
                    {msg.phone && <span className="text-[9px] text-gray-500 font-sans block">{msg.phone}</span>}
                  </td>
                  <td className="p-4 text-gray-300 font-sans font-semibold">{msg.subject || 'No Subject'}</td>
                  <td className="p-4 text-gray-400 font-sans max-w-sm line-clamp-2 mt-2">{msg.message}</td>
                  <td className="p-4">
                    <button
                      onClick={() => toggleResolved(msg.id, msg.status)}
                      className={`px-3 py-1 text-[10px] font-semibold uppercase tracking-wider border rounded-none transition-colors ${
                        msg.status === 'Resolved' 
                          ? 'bg-green-950/20 text-green-500 border-green-900/30' 
                          : 'bg-[#C9A227]/10 text-[#C9A227] border-[#C9A227]/30'
                      }`}
                    >
                      {msg.status === 'Resolved' ? 'Resolved' : 'Mark Resolved'}
                    </button>
                  </td>
                  <td className="p-4 text-xs text-gray-500">
                    {new Date(msg.created_at).toLocaleDateString('en-IN')}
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
