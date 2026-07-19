import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import AdminLogin from '../admin/AdminLogin';
import { AdminLayout } from '../admin/AdminLayout';
import { AdminDashboard } from '../admin/AdminDashboard';
import { AdminMenu } from '../admin/AdminMenu';
import { AdminGallery } from '../admin/AdminGallery';
import { AdminOffers } from '../admin/AdminOffers';
import { AdminReviewModeration } from '../admin/AdminReviewModeration';
import { AdminTestimonials } from '../admin/AdminTestimonials';
import { AdminFranchiseInquiries } from '../admin/AdminFranchiseInquiries';
import { AdminContactInquiries } from '../admin/AdminContactInquiries';
import { AdminSettings } from '../admin/AdminSettings';
import { SEO } from '../seo/SEO';

export default function Admin() {
  const { user, loading } = useAuth();
  const [currentTab, setCurrentTab] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center text-[#C9A227] font-sans">
        Validating Admin Credentials...
      </div>
    );
  }

  // Auth Guard: Show login screen if not authenticated
  if (!user) {
    return (
      <>
        <SEO title="Admin Authentication Portal — Zaikedar Hyderabadi" />
        <AdminLogin />
      </>
    );
  }

  // Sub-module routing switch
  const renderTabContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'menu':
        return <AdminMenu />;
      case 'gallery':
        return <AdminGallery />;
      case 'offers':
        return <AdminOffers />;
      case 'reviews':
        return <AdminReviewModeration />;
      case 'testimonials':
        return <AdminTestimonials />;
      case 'franchise':
        return <AdminFranchiseInquiries />;
      case 'contact':
        return <AdminContactInquiries />;
      case 'settings':
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <>
      <SEO title="Nizam Admin Control — Zaikedar Hyderabadi" />
      <AdminLayout currentTab={currentTab} setCurrentTab={setCurrentTab}>
        {renderTabContent()}
      </AdminLayout>
    </>
  );
}
