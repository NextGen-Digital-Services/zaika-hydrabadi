import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { UtensilsCrossed } from 'lucide-react';

export default function AdminLogin() {
  const { user, signIn, loading } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (user && !loading) {
      navigate('/admin/dashboard');
    }
  }, [user, loading, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSigningIn(true);

    try {
      await signIn(email, password);
      navigate('/admin/dashboard');
    } catch (err) {
      setErrorMsg(err.message || 'Invalid admin credentials.');
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-md bg-[#141414] border border-[#B8860B]/20 p-8 flex flex-col items-center gap-6">
        
        {/* Brand Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <UtensilsCrossed className="text-[#C9A227] w-8 h-8" />
          <h1 className="font-serif font-bold text-2xl tracking-wider text-[#F5F1E8] uppercase">
            Zaikedar Control
          </h1>
          <span className="text-[9px] font-sans tracking-[0.3em] text-[#C9A227] uppercase">
            Authorized Personnel Only
          </span>
        </div>

        {errorMsg && (
          <div className="w-full bg-red-950/50 border border-red-700 p-4 text-xs font-sans text-red-200">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleLogin} className="w-full flex flex-col gap-6 font-sans">
          {/* Email input */}
          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">
              Admin Email
            </label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@zaikedarhyderabadi.com"
              className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
              required
            />
          </div>

          {/* Password input */}
          <div className="flex flex-col">
            <label className="text-[10px] uppercase tracking-wider text-gray-400 mb-2 font-semibold">
              Security Key
            </label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="bg-[#0A0A0A] border border-[#B8860B]/30 px-4 py-3 text-sm text-[#F5F1E8] focus:outline-none focus:border-[#C9A227]"
              required
            />
          </div>

          <Button 
            type="submit" 
            variant="primary" 
            size="md" 
            className="w-full mt-2"
            disabled={signingIn}
          >
            {signingIn ? 'Validating Credentials...' : 'Authenticate Access'}
          </Button>
        </form>
      </div>
    </div>
  );
}
