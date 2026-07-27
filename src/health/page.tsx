import { useState, useEffect } from "react";

export default function HealthPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos/1")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="mb-10 animate-fade-in-up">
        <h1 className="text-4xl font-bold text-white mb-2">Health Check</h1>
        <p className="text-slate-400">System diagnostics and API status</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className={`w-3 h-3 rounded-full ${loading ? "bg-amber-400 animate-pulse" : error ? "bg-red-400" : "bg-green-400"}`}></div>
            <h2 className="text-lg font-semibold text-white">API Status</h2>
          </div>

          {loading && (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-4 bg-white/5 rounded-full w-3/4 animate-pulse"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-4 bg-white/5 rounded-full w-1/2 animate-pulse"></div>
              </div>
              <div className="flex items-center gap-3">
                <div className="h-4 bg-white/5 rounded-full w-2/3 animate-pulse"></div>
              </div>
              <p className="text-sm text-slate-400 mt-4">Fetching data from API...</p>
            </div>
          )}

          {error && (
            <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
              <p className="text-red-300 text-sm font-medium">Connection Error</p>
              <p className="text-red-400/70 text-xs mt-1">{error}</p>
            </div>
          )}

          {data && (
            <div className="space-y-3">
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                <span className="text-slate-400 text-sm">Status</span>
                <span className="text-green-400 text-sm font-medium flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  Connected
                </span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                <span className="text-slate-400 text-sm">Response</span>
                <span className="text-white text-sm font-mono">200 OK</span>
              </div>
              <div className="flex justify-between items-center p-3 rounded-lg bg-white/5">
                <span className="text-slate-400 text-sm">Endpoint</span>
                <span className="text-white text-sm font-mono">jsonplaceholder</span>
              </div>
            </div>
          )}
        </div>

        <div className="glass-card p-8">
          <h2 className="text-lg font-semibold text-white mb-6">Response Data</h2>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="h-10 bg-white/5 rounded-lg animate-pulse"></div>
              ))}
            </div>
          ) : error ? (
            <div className="flex items-center justify-center h-48 text-slate-500 text-sm">
              No data available
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(data).map(([key, value]) => (
                <div key={key} className="flex justify-between items-center p-3 rounded-lg bg-white/5 hover:bg-white/8 transition-colors">
                  <span className="text-slate-400 text-sm capitalize">{key.replace(/_/g, " ")}</span>
                  <span className="text-white text-sm font-mono">{String(value)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
