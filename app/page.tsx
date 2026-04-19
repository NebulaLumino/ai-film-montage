"use client";
import { useState } from "react";

export default function FilmMontagePage() {
  const [filmType, setFilmType] = useState("");
  const [tone, setTone] = useState("dramatic");
  const [duration, setDuration] = useState("short");
  const [scenes, setScenes] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!filmType || !scenes) { setError("Please fill in film type and describe your scenes."); return; }
    setLoading(true); setError(""); setResult("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ filmType, tone, duration, scenes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.montage);
    } catch (e: any) { setError(e.message); } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="text-4xl">🎬</span>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-rose-500 bg-clip-text text-transparent">
              Film Montage Editor
            </h1>
          </div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            AI-powered movie trailer scripts and film montage planners for editors and filmmakers.
          </p>
        </div>

        <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Film / Content Type <span className="text-red-400">*</span></label>
              <select value={filmType} onChange={e => setFilmType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="">Select type</option>
                <option value="action">Action / Thriller</option>
                <option value="horror">Horror / Suspense</option>
                <option value="romance">Romance / Drama</option>
                <option value="comedy">Comedy / Satire</option>
                <option value="scifi">Sci-Fi / Fantasy</option>
                <option value="documentary">Documentary</option>
                <option value="sports">Sports Highlight</option>
                <option value="wedding">Wedding / Event</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Tone</label>
              <select value={tone} onChange={e => setTone(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="dramatic">Dramatic</option>
                <option value="fast-paced">Fast-Paced / energetic</option>
                <option value="emotional">Emotional / Tender</option>
                <option value="dark">Dark / Ominous</option>
                <option value="uplifting">Uplifting / Inspirational</option>
                <option value="nostalgic">Nostalgic / Retro</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Montage Duration</label>
              <select value={duration} onChange={e => setDuration(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500">
                <option value="short">Short (30s - 1min)</option>
                <option value="medium">Medium (1-3 min)</option>
                <option value="long">Long (3-5 min)</option>
                <option value="trailer">Full Trailer (2-3 min)</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Scene Description <span className="text-red-400">*</span>
            </label>
            <textarea value={scenes} onChange={e => setScenes(e.target.value)} rows={5}
              placeholder="Describe the key scenes, moments, or footage you have. e.g., Opening chase scene, dramatic reveal, emotional confrontation, hero's triumph..."
              className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none" />
          </div>
          {error && <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-red-300 text-sm">{error}</div>}
          <button onClick={handleGenerate} disabled={loading}
            className="w-full bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 disabled:opacity-50 text-white font-semibold py-4 rounded-xl transition-all text-lg shadow-lg shadow-red-900/30">
            {loading ? "🎬 Editing montage..." : "🎞️ Generate Film Montage"}
          </button>
        </div>

        {result && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-red-300">Film Montage Plan</h2>
              <button onClick={() => navigator.clipboard.writeText(result)} className="text-sm text-gray-400 hover:text-white transition-colors">📋 Copy</button>
            </div>
            <pre className="whitespace-pre-wrap text-gray-300 font-sans text-sm leading-relaxed bg-gray-800/50 rounded-xl p-4 border border-gray-700">{result}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
