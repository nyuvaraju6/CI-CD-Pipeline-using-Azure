import { useState } from 'react';
import { codeTemplates } from '../data/codeTemplates';
import { Copy, Check, Download, FileCode, Folder, ChevronDown, ChevronRight } from 'lucide-react';

export default function FileExplorer() {
  const [selectedFile, setSelectedFile] = useState(codeTemplates[0]);
  const [copied, setCopied] = useState(false);
  const [isFolderOpen, setIsFolderOpen] = useState(true);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([selectedFile.content], { type: 'text/plain;charset=utf-8' });
    element.href = URL.createObjectURL(file);
    element.download = selectedFile.name;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
      {/* File Tree Navigation Side */}
      <div className="lg:col-span-1 bg-slate-950 border-r border-slate-800 p-3">
        <h3 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-3">Workspace Explorer</h3>
        
        {/* Project Folder Structure Root */}
        <div className="space-y-0.5 select-none">
          <div
            onClick={() => setIsFolderOpen(!isFolderOpen)}
            className="flex items-center gap-1.5 p-1 hover:bg-slate-900 rounded text-xs font-bold text-slate-300 cursor-pointer"
          >
            {isFolderOpen ? <ChevronDown className="h-3 w-3 text-slate-500" /> : <ChevronRight className="h-3 w-3 text-slate-500" />}
            <Folder className="h-3.5 w-3.5 text-amber-500 fill-amber-500/20" />
            <span>student-management-system</span>
          </div>

          {isFolderOpen && (
            <div className="pl-3 border-l border-slate-800/80 ml-2.5 space-y-0.5 mt-0.5">
              {/* Files Loop */}
              {codeTemplates.map((template) => {
                const isSelected = selectedFile.name === template.name;
                return (
                  <button
                    key={template.name}
                    onClick={() => setSelectedFile(template)}
                    className={`w-full flex items-center gap-1.5 p-1 rounded text-xs font-mono text-left transition-all ${
                      isSelected
                        ? 'bg-blue-600/10 border border-blue-500/30 text-blue-400'
                        : 'border border-transparent text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                    }`}
                  >
                    <FileCode className={`h-3.5 w-3.5 flex-shrink-0 ${isSelected ? 'text-blue-400' : 'text-slate-500'}`} />
                    <span className="truncate">{template.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Code Display Content Side */}
      <div className="lg:col-span-3 flex flex-col bg-slate-900 min-w-0">
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-950 p-3 border-b border-slate-800 gap-2.5">
          <div className="min-w-0">
            <h4 className="text-xs font-bold text-white font-sans">{selectedFile.name}</h4>
            <p className="text-[10px] text-slate-400 truncate mt-0.5 font-mono">{selectedFile.path}</p>
          </div>
          <div className="flex gap-1.5 w-full sm:w-auto">
            <button
              onClick={handleCopy}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 font-bold text-[11px] px-2.5 py-1.5 rounded transition-all"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-500 text-white font-bold text-[11px] px-2.5 py-1.5 rounded transition-all"
            >
              <Download className="h-3 w-3" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Short info bar */}
        <div className="bg-slate-950/40 p-2.5 border-b border-slate-800/60">
          <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{selectedFile.description}</p>
        </div>

        {/* Code Block */}
        <div className="flex-1 overflow-auto max-h-[480px]">
          <pre className="p-4 font-mono text-xs text-slate-300 leading-relaxed bg-slate-950 overflow-x-auto select-all">
            <code>{selectedFile.content}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
