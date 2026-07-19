import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { 
  LayoutDashboard, 
  Utensils, 
  Image, 
  Percent, 
  MessageSquare, 
  Star, 
  Briefcase, 
  Mail, 
  Settings, 
  LogOut,
  Menu as MenuIcon,
  X
} from 'lucide-react';

export function AdminLayout({ children, currentTab, setCurrentTab }) {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'menu', label: 'Menu CRUD', icon: <Utensils size={18} /> },
    { id: 'gallery', label: 'Gallery', icon: <Image size={18} /> },
    { id: 'offers', label: 'Offers & Coupons', icon: <Percent size={18} /> },
    { id: 'reviews', label: 'Review Moderation', icon: <Star size={18} /> },
    { id: 'testimonials', label: 'Curated Testimonials', icon: <MessageSquare size={18} /> },
    { id: 'franchise', label: 'Franchise Leads', icon: <Briefcase size={18} /> },
    { id: 'contact', label: 'Contact Leads', icon: <Mail size={18} /> },
    { id: 'settings', label: 'Copy Management', icon: <Settings size={18} /> },
  ];

  const handleLogout = async () => {
    try {
      await signOut();
      navigate('/admin');
    } catch (e) {
      console.error("Logout error", e);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-[#C9A227] font-sans">
        Verifying credential protocols...
      </div>
    );
  }

  if (!user) {
    // Redirect to login handled by App.jsx or return null
    return null;
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F1E8] flex flex-col md:flex-row">
      {/* Mobile Top Bar */}
      <div className="md:hidden flex items-center justify-between bg-[#141414] border-b border-[#B8860B]/20 px-6 py-4">
        <span className="font-serif font-bold text-lg text-[#C9A227]">Zaikedar Control</span>
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-[#F5F1E8] hover:text-[#C9A227] focus:outline-none"
        >
          {mobileOpen ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed md:sticky top-0 z-30 w-64 h-screen bg-[#141414] border-r border-[#B8860B]/20 p-6 flex flex-col justify-between transition-transform duration-300 md:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col gap-8">
          <div className="hidden md:flex flex-col">
            <span className="font-serif font-bold text-xl tracking-wider text-[#F5F1E8]">
              ZAIKEDAR ADMIN
            </span>
            <span className="text-[9px] font-sans tracking-[0.2em] text-[#C9A227] uppercase">
              Management Portal
            </span>
          </div>

          <nav className="flex flex-col gap-1 font-sans text-xs">
            {menuItems.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentTab(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 border font-semibold transition-colors uppercase tracking-wider text-left ${
                    active 
                      ? 'bg-[#C9A227] text-[#0A0A0A] border-[#C9A227]' 
                      : 'bg-transparent text-gray-400 border-transparent hover:text-[#C9A227] hover:border-[#C9A227]/30'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 text-red-400 hover:text-red-300 font-sans font-semibold uppercase tracking-wider text-xs border border-transparent hover:border-red-900/30 p-4 transition-colors text-left"
        >
          <LogOut size={18} />
          Sign Out Portal
        </button>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-grow p-6 md:p-10 max-w-7xl mx-auto w-full overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}
