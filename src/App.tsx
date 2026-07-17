import { useState } from 'react';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import PipelineSimulator from './components/PipelineSimulator';
import FileExplorer from './components/FileExplorer';
import Troubleshooter from './components/Troubleshooter';
import InternshipSubmission from './components/InternshipSubmission';
import { guides } from './data/guides';

import {
  Cpu,
  Settings,
  FileCode,
  Play,
  AlertTriangle,
  Award,
  BookOpen,
  Layers,
  Terminal,
  Server,
  Cloud,
  ChevronRight,
  GitFork,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'architecture' | 'guides' | 'files' | 'simulator' | 'troubleshoot' | 'internship'>('architecture');
  const [activeGuideSec, setActiveGuideSec] = useState('azure-portal');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Professional Global Header bar */}
      <header className="border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="p-1.5 bg-gradient-to-tr from-blue-600 to-cyan-500 text-white rounded-lg shadow-lg">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-extrabold tracking-tight text-white font-sans">Azure DevOps CI/CD Portal</h1>
                <span className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-semibold">
                  Spring Boot 3
                </span>
              </div>
              <p className="text-[11px] text-slate-400 mt-0.5 font-sans">
                Enterprise DevOps Portfolio & Pipeline Generator for Student Management Systems
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-[11px] font-mono bg-slate-900 px-2.5 py-1 rounded-md border border-slate-800">
            <div className="flex items-center gap-1.5 text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>DevOps Env: Production</span>
            </div>
            <span className="text-slate-700">|</span>
            <div className="text-slate-400">
              Target ID: <span className="text-blue-400 font-bold">CA-DEVOPS-90234</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Workspace Area */}
      <main className="max-w-7xl mx-auto px-4 py-5 space-y-5">
        
        {/* Enterprise Quick Metrics Ribbon */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-lg flex items-center gap-3">
            <div className="p-2 bg-blue-500/10 text-blue-400 rounded-md flex-shrink-0">
              <Cloud className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Runtime platform</span>
              <span className="text-xs font-bold text-slate-200">Azure Web App Linux</span>
            </div>
          </div>

          <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-lg flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-md flex-shrink-0">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">JDK Base Runtime</span>
              <span className="text-xs font-bold text-slate-200">Java 17 (Gradle)</span>
            </div>
          </div>

          <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-lg flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-md flex-shrink-0">
              <GitFork className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Trigger strategy</span>
              <span className="text-xs font-bold text-slate-200">GitHub push (main)</span>
            </div>
          </div>

          <div className="p-3 bg-slate-900/40 border border-slate-900 rounded-lg flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-md flex-shrink-0">
              <CheckCircle2 className="h-4.5 w-4.5" />
            </div>
            <div>
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Pipeline Security</span>
              <span className="text-xs font-bold text-slate-200">Non-Root Containers</span>
            </div>
          </div>
        </section>

        {/* Global Navigation Tabs Bar */}
        <nav className="flex flex-wrap border-b border-slate-900 gap-0.5 select-none">
          <button
            onClick={() => setActiveTab('architecture')}
            className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase font-bold border-b-2 transition-all ${
              activeTab === 'architecture'
                ? 'border-blue-500 text-blue-400 bg-blue-500/[0.02]'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            1. Architecture
          </button>

          <button
            onClick={() => setActiveTab('guides')}
            className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase font-bold border-b-2 transition-all ${
              activeTab === 'guides'
                ? 'border-blue-500 text-blue-400 bg-blue-500/[0.02]'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            2. Portal & DevOps Guides
          </button>

          <button
            onClick={() => setActiveTab('files')}
            className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase font-bold border-b-2 transition-all ${
              activeTab === 'files'
                ? 'border-blue-500 text-blue-400 bg-blue-500/[0.02]'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
            }`}
          >
            <FileCode className="h-3.5 w-3.5" />
            3. Project File Generator
          </button>

          <button
            onClick={() => setActiveTab('simulator')}
            className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase font-bold border-b-2 transition-all ${
              activeTab === 'simulator'
                ? 'border-blue-500 text-blue-400 bg-blue-500/[0.02]'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
            }`}
          >
            <Play className="h-3.5 w-3.5" />
            4. Live Pipeline Simulator
          </button>

          <button
            onClick={() => setActiveTab('troubleshoot')}
            className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase font-bold border-b-2 transition-all ${
              activeTab === 'troubleshoot'
                ? 'border-blue-500 text-blue-400 bg-blue-500/[0.02]'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
            }`}
          >
            <AlertTriangle className="h-3.5 w-3.5" />
            5. Troubleshooter
          </button>

          <button
            onClick={() => setActiveTab('internship')}
            className={`flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono uppercase font-bold border-b-2 transition-all ${
              activeTab === 'internship'
                ? 'border-blue-500 text-blue-400 bg-blue-500/[0.02]'
                : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-800'
            }`}
          >
            <Award className="h-3.5 w-3.5" />
            6. Internship Submission
          </button>
        </nav>

        {/* Tab Contents Switching Logic */}
        <section className="transition-all duration-300">
          
          {/* TAB 1: ARCHITECTURE MAP */}
          {activeTab === 'architecture' && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-slate-900/30 p-4 rounded-lg border border-slate-900 leading-relaxed text-xs">
                <p className="font-sans text-slate-300">
                  Welcome to the **Enterprise Azure DevOps CI/CD Portal**. This sandbox implements a secure DevOps delivery workflow for a Java Spring Boot 3 student portal. Below is the full infrastructure diagram mapping developers to Azure containers. Hover or click nodes to inspect ports, webhooks, security privileges, and configurations.
                </p>
              </div>
              <ArchitectureDiagram />
            </div>
          )}

          {/* TAB 2: PORTAL AND DEVOPS SETUP GUIDES */}
          {activeTab === 'guides' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 animate-fade-in">
              {/* Guides sidebar */}
              <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-xl p-3 h-fit space-y-1">
                <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-2">Setup Modules</span>
                {guides.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setActiveGuideSec(g.id)}
                    className={`w-full text-left p-2 rounded-lg text-xs font-sans transition-all flex items-center justify-between ${
                      activeGuideSec === g.id
                        ? 'bg-blue-600 text-white font-semibold shadow'
                        : 'text-slate-400 hover:bg-slate-950 hover:text-slate-200'
                    }`}
                  >
                    <span>{g.title.split('. ')[1]}</span>
                    <ChevronRight className="h-3.5 w-3.5 opacity-70" />
                  </button>
                ))}
              </div>

              {/* Guide Contents panel */}
              <div className="lg:col-span-3 bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
                {(() => {
                  const currentGuide = guides.find((g) => g.id === activeGuideSec);
                  if (!currentGuide) return null;
                  return (
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold text-white font-sans">{currentGuide.title}</h3>
                        <p className="text-xs text-slate-400 mt-0.5 font-sans leading-relaxed">{currentGuide.description}</p>
                      </div>

                      <div className="space-y-3.5">
                        {currentGuide.steps.map((st, idx) => (
                          <div key={idx} className="p-4 bg-slate-950 rounded-lg border border-slate-850/80 space-y-3">
                            <h4 className="text-xs font-bold text-blue-400 font-sans tracking-wide uppercase">{st.title}</h4>
                            
                            {/* Detailed bullet list */}
                            <ul className="space-y-1 pl-4 list-disc text-xs text-slate-300 font-sans">
                              {st.instructions.map((ins, index) => (
                                <li key={index} className="leading-relaxed">{ins}</li>
                              ))}
                            </ul>

                            {/* Commands block */}
                            {st.commands && st.commands.length > 0 && (
                              <div className="space-y-1">
                                <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Terminal Command execution</span>
                                <pre className="bg-black/80 p-2.5 rounded border border-slate-900 font-mono text-[11px] text-slate-300 overflow-x-auto select-all">
                                  <code>{st.commands.join('\n')}</code>
                                </pre>
                              </div>
                            )}

                            {/* Protip snippet */}
                            {st.proTip && (
                              <div className="p-2.5 bg-blue-500/5 rounded border border-blue-500/10 text-xs text-slate-400 leading-relaxed flex items-start gap-2">
                                <span className="text-blue-400 font-bold font-mono">PRO-TIP:</span>
                                <p className="font-sans">{st.proTip}</p>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}

          {/* TAB 3: PROJECT FILE EXPLORER AND GENERATOR */}
          {activeTab === 'files' && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-slate-900/30 p-4 rounded-lg border border-slate-900 leading-relaxed text-xs">
                <p className="font-sans text-slate-300">
                  Explore and download all the fully commented, production-grade configuration files required for the **Java Spring Boot Student Management System**. This includes the multi-stage **`azure-pipelines.yml`**, secure containerized **`Dockerfile`**, and sample Spring source codes.
                </p>
              </div>
              <FileExplorer />
            </div>
          )}

          {/* TAB 4: INTERACTIVE LOGS PIPELINE SIMULATOR */}
          {activeTab === 'simulator' && (
            <div className="space-y-4 animate-fade-in">
              <div className="bg-slate-900/30 p-4 rounded-lg border border-slate-900 leading-relaxed text-xs">
                <p className="font-sans text-slate-300">
                  Experience a live DevOps agent runtime directly in the portal. Toggle between a successful deployment, a registry authentication failure, and an app container startup timeout with **Automated Fail-safe Rollback** reverting the App Service pool to stability.
                </p>
              </div>
              <PipelineSimulator />
            </div>
          )}

          {/* TAB 5: TROUBLESHOOTING KNOWLEDGE DATABASE */}
          {activeTab === 'troubleshoot' && (
            <div className="space-y-4 animate-fade-in">
              <Troubleshooter />
            </div>
          )}

          {/* TAB 6: CODEALPHA INTERNSHIP SUBMISSION HUB */}
          {activeTab === 'internship' && (
            <div className="space-y-4 animate-fade-in">
              <InternshipSubmission />
            </div>
          )}

        </section>
      </main>

      {/* Modern, Simple, Elegant Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-5 px-4 mt-8 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-xs font-mono text-slate-500">
          <div>
            CodeAlpha DevOps Portfolio • Student Management System
          </div>
          <div>
            Built with 💙 for Yuvaraju N • ID: CA-DEVOPS-90234
          </div>
        </div>
      </footer>
    </div>
  );
}
