import React, { useState } from 'react'; // Added missing imports
import Layout from '../components/Layout';

const Search = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false); // Added loading state

  const onSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    try {
      const response = await fetch(
        `https://stage3-backend-production.up.railway.app/api/profiles/search?q=${encodeURIComponent(query)}`,
        {
          headers: { "X-API-Version": "1" }, // Requirement: API Versioning
          credentials: "include" // Requirement: Send HTTP-only cookies
        }
      );
      const res = await response.json();
      
      // The API returns { "status": "success", "data": [...] }
      if (res.status === "success") {
        setResults(res.data || []);
      }
    } catch (error) {
      console.error("Search failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-4xl mx-auto mb-12">
        <h2 className="text-3xl font-bold mb-6 text-center text-slate-800">Natural Language Search</h2>
        <form onSubmit={onSearch} className="relative mb-10">
          <input 
            type="text" 
            className="w-full p-5 pl-6 pr-24 rounded-2xl border-2 border-slate-200 focus:border-indigo-500 outline-none shadow-lg transition-all"
            placeholder="e.g. 'Adults from Nigeria' or 'males'..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button 
            type="submit" 
            disabled={loading}
            className="absolute right-3 top-3 bottom-3 bg-indigo-600 text-white px-6 rounded-xl font-bold hover:bg-indigo-700 disabled:bg-slate-400"
          >
            {loading ? "Searching..." : "Search"}
          </button>
        </form>

        {/* --- RESULTS TABLE --- */}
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
              {results.length > 0 ? (
                results.map((p) => (
                  <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-800">{p.name}</td>
                    <td className="px-6 py-4">
                      <span className="bg-slate-100 px-2 py-1 rounded text-xs font-bold uppercase tracking-tight">
                        {p.country_id}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500">{p.age_group}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="3" className="p-12 text-center text-slate-400">
                    {loading ? "Processing natural language query..." : "No profiles found matching your search."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Search;

