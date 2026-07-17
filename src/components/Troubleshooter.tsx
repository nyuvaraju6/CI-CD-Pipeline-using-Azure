import { useState } from 'react';
import { commonErrors } from '../data/errors';
import { Search, ShieldAlert, Cpu, CheckCircle2, ChevronDown, ChevronUp, AlertCircle, HelpCircle } from 'lucide-react';

export default function Troubleshooter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'gradle' | 'docker' | 'devops' | 'appservice'>('all');
  const [expandedId, setExpandedId] = useState<string | null>('err1'); // Default open first

  // Filter items
  const filteredErrors = commonErrors.filter((err) => {
    const matchesCategory = selectedCategory === 'all' || err.category === selectedCategory;
    const matchesSearch =
      err.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      err.rootCause.toLowerCase().includes(searchQuery.toLowerCase()) ||
      err.solution.toLowerCase().includes(searchQuery.toLowerCase()) ||
      err.errorLog.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-4 bg-slate-900/40 p-4 rounded-xl border border-slate-800">
      {/* Header and description */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-base font-bold text-white font-sans">Pipeline Troubleshooter</h3>
          <p className="text-xs text-slate-400 mt-0.5 font-sans leading-normal">
            A comprehensive, beginner-friendly guide to solving common Azure DevOps compilation, registry, containerization, and App Service start errors.
          </p>
        </div>
        
        {/* Category select buttons */}
        <div className="flex flex-wrap gap-1">
          {(['all', 'gradle', 'docker', 'devops', 'appservice'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2 py-1 rounded text-[10px] font-mono border transition-all uppercase ${
                selectedCategory === cat
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-slate-950 border-slate-850 text-slate-400 hover:border-slate-750'
              }`}
            >
              {cat === 'all' ? 'All Filters' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-2 h-3.5 w-3.5 text-slate-500" />
        <input
          type="text"
          placeholder="Search errors by keyword, error logs, causes, or solutions..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-950 border border-slate-800 rounded-lg py-1.5 pl-8.5 pr-3 text-xs font-mono text-slate-300 placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-all"
        />
      </div>

      {/* Errors Accordion List */}
      <div className="space-y-2">
        {filteredErrors.length === 0 ? (
          <div className="bg-slate-950/50 p-6 rounded-lg border border-slate-800/50 text-center text-slate-500">
            <HelpCircle className="h-6 w-6 mx-auto text-slate-700 animate-pulse mb-1.5" />
            <p className="text-xs font-sans font-semibold">No errors match your active search terms.</p>
            <p className="text-[11px] text-slate-600 mt-0.5">Try clearing your filters or searching for generic terms like "authorized", "connection", or "Gradle".</p>
          </div>
        ) : (
          filteredErrors.map((err) => {
            const isOpen = expandedId === err.id;
            return (
              <div
                key={err.id}
                className={`border rounded-lg overflow-hidden transition-all duration-300 ${
                  isOpen ? 'bg-slate-950/80 border-slate-700' : 'bg-slate-950/30 border-slate-800/80 hover:border-slate-700'
                }`}
              >
                {/* Header Title Bar */}
                <div
                  onClick={() => setExpandedId(isOpen ? null : err.id)}
                  className="flex justify-between items-center p-3 cursor-pointer select-none"
                >
                  <div className="flex items-center gap-2.5">
                    <div className={`p-1 rounded ${
                      err.category === 'gradle' ? 'bg-amber-500/10 text-amber-500' :
                      err.category === 'docker' ? 'bg-cyan-500/10 text-cyan-500' :
                      err.category === 'devops' ? 'bg-blue-500/10 text-blue-500' :
                      'bg-emerald-500/10 text-emerald-500'
                    }`}>
                      <AlertCircle className="h-3.5 w-3.5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold font-sans text-white">{err.title}</span>
                      <span className="ml-2 px-1.5 py-0.5 rounded text-[9px] font-mono uppercase bg-slate-900 border border-slate-800 text-slate-400">
                        {err.category}
                      </span>
                    </div>
                  </div>
                  <div>
                    {isOpen ? <ChevronUp className="h-3.5 w-3.5 text-slate-400" /> : <ChevronDown className="h-3.5 w-3.5 text-slate-400" />}
                  </div>
                </div>

                {/* Details collapsible section */}
                {isOpen && (
                  <div className="p-3 border-t border-slate-800 bg-slate-950 text-xs leading-relaxed space-y-3">
                    {/* Simulated terminal logs */}
                    <div>
                      <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">Console Output Exception</span>
                      <pre className="bg-black/60 p-2.5 rounded border border-slate-850 font-mono text-[11px] text-rose-400 overflow-x-auto">
                        <code>{err.errorLog}</code>
                      </pre>
                    </div>

                    {/* Breakdown section */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* Why it happens */}
                      <div className="bg-slate-900/50 p-2.5 rounded border border-slate-850">
                        <span className="text-[9px] font-mono font-bold text-blue-400 uppercase tracking-widest block mb-1">Root Cause & Explanation</span>
                        <p className="text-slate-300 font-sans leading-relaxed text-[11px]">{err.rootCause}</p>
                      </div>

                      {/* How to solve it */}
                      <div className="bg-emerald-500/5 p-2.5 rounded border border-emerald-500/10">
                        <span className="text-[9px] font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-1">DevOps Mitigation Step</span>
                        <p className="text-slate-300 font-sans leading-relaxed text-[11px]">{err.solution}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
