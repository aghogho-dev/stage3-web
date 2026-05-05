import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';

const Dashboard = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({ total: 0, total_pages: 1 });

  const fetchData = async () => {
    setLoading(true);
    const response = await fetch(`https://stage3-backend-production.up.railway.app/api/profiles/?page=${page}&limit=10`, {
      headers: { "X-API-Version": "1" },
      credentials: "include"
    });
    const result = await response.json();
    console.log(result);
    if (result.status === "success") {
      setProfiles(result.data);
      setMeta({ total: result.total, total_pages: result.total_pages });
    }
    setLoading(false);
  };

  useEffect(() => { fetchData(); }, [page]);

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Total Profiles</p>
          <p className="text-5xl font-black text-slate-900 mt-2">{meta.total}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider">Active Page</p>
          <p className="text-5xl font-black text-indigo-600 mt-2">{page} <span className="text-lg text-slate-300">/ {meta.total_pages}</span></p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase font-bold">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Country</th>
              <th className="px-6 py-4">Age Group</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
              <tr><td colSpan="3" className="p-12 text-center text-slate-400 animate-pulse">Loading profiles...</td></tr>
            ) : profiles.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-semibold text-slate-800">{p.name}</td>
                <td className="px-6 py-4"><span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold">{p.country_id}</span></td>
                <td className="px-6 py-4 text-slate-500">{p.age_group}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="mt-8 flex justify-center gap-4">
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-6 py-2 bg-white border rounded-xl shadow-sm disabled:opacity-30">Previous</button>
        <button disabled={page >= meta.total_pages} onClick={() => setPage(p => p + 1)} className="px-6 py-2 bg-white border rounded-xl shadow-sm disabled:opacity-30">Next</button>
      </div>
    </Layout>
  );
};

export default Dashboard;