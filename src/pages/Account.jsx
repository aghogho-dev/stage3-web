import React, { useState, useEffect } from 'react'; // Added missing imports
import Layout from '../components/Layout';

const Account = () => {
  const [user, setUser] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Requirement: Must include X-API-Version and credentials for cookie access
    fetch('https://stage3-backend-production.up.railway.app/auth/whoami', { 
      headers: { "X-API-Version": "1" },
      credentials: "include" 
    })
      .then(res => {
        if (!res.ok) throw new Error("Failed to fetch user data");
        return res.json();
      })
      .then(data => {
        // Handle potential different response structures (e.g., data.user vs data)
        setUser(data.user || data);
      })
      .catch(err => {
        console.error(err);
        setError("Session expired or unauthorized");
      });
  }, []);

  if (error) return <Layout><div className="text-center p-10 text-red-500">{error}</div></Layout>;
  if (!user) return <Layout><p className="text-center p-10">Loading account...</p></Layout>;

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white rounded-3xl shadow-xl border border-slate-100 p-8 text-center">
        {/* Requirement: Display user identity and role */}
        <div className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-indigo-100 bg-slate-200 flex items-center justify-center overflow-hidden">
           {user.avatar_url ? (
             <img src={user.avatar_url} alt="Avatar" className="w-full h-full object-cover" />
           ) : (
             <span className="text-2xl font-bold text-indigo-300">{user.username?.charAt(0).toUpperCase()}</span>
           )}
        </div>
        
        <h2 className="text-2xl font-bold text-slate-800">@{user.username}</h2>
        <p className="text-slate-500 mb-6">{user.email || "No email provided"}</p>
        
        <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
          <p className="text-xs font-bold text-indigo-400 uppercase mb-1 tracking-widest">Assigned Role</p>
          <p className="text-xl font-black text-indigo-900 uppercase tracking-tighter">
            {user.role || "Analyst"}
          </p>
        </div>

        <div className="mt-6 text-left space-y-2">
            <div className="text-[10px] text-slate-400 uppercase font-bold px-2">Account Details</div>
            <div className="bg-slate-50 p-3 rounded-lg text-xs text-slate-600 break-all">
                <strong>User ID:</strong> {user.id}
            </div>
        </div>
      </div>
    </Layout>
  );
};

export default Account;




