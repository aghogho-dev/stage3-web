import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Layout = ({ children }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    // Requirement: Invalidate session server-side
    await fetch('https://stage3-backend-production.up.railway.app/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <nav className="sticky top-0 z-10 mb-8 bg-white/80 backdrop-blur-md p-4 shadow-sm border-b border-slate-200">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link to="/" className="text-xl font-bold text-indigo-600">Insighta Labs+</Link>
          <div className="flex items-center gap-6">
            <Link to="/" className="text-slate-600 hover:text-indigo-600 font-medium">Dashboard</Link>
            <Link to="/search" className="text-slate-600 hover:text-indigo-600 font-medium">Search</Link>
            <Link to="/account" className="text-slate-600 hover:text-indigo-600 font-medium">Account</Link>
            <button onClick={handleLogout} className="text-red-500 font-semibold hover:bg-red-50 px-3 py-1 rounded-md transition-all">Logout</button>
          </div>
        </div>
      </nav>
      <main className="max-w-6xl mx-auto px-4 pb-12">{children}</main>
    </div>
  );
};

export default Layout;