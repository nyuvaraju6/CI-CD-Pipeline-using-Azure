import { useState } from 'react';
import { ShieldCheck, Award, Copy, Check, Download, Layers, Globe, Database, Calendar } from 'lucide-react';

export default function InternshipSubmission() {
  const [studentName, setStudentName] = useState('Yuvaraju N');
  const [internId, setInternId] = useState('CA-DEVOPS-90234');
  const [registryPrefix, setRegistryPrefix] = useState('acrstuentmgmtprod');
  const [webAppName, setWebAppName] = useState('app-student-mgmt-prod');
  const [copiedBadge, setCopiedBadge] = useState<string | null>(null);

  const handleCopyBadge = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedBadge(id);
      setTimeout(() => setCopiedBadge(null), 2000);
    } catch (err) {
      console.error('Failed to copy badge markdown', err);
    }
  };

  const currentDateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="space-y-4">
      {/* Configuration Metadata Form */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-xl">
        <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3 mb-3">
          <div className="p-1.5 bg-blue-600/10 text-blue-400 rounded-lg">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white font-sans">CodeAlpha DevOps Internship Hub</h3>
            <p className="text-[11px] text-slate-400 font-sans mt-0.5">Customize your student parameters to instantly inject them into the deployment mock screens, build badges, and screenshots checklist.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          <div className="space-y-1">
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Student Full Name</label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded py-1.5 px-2.5 text-xs font-sans text-slate-300 focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">Internship ID</label>
            <input
              type="text"
              value={internId}
              onChange={(e) => setInternId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded py-1.5 px-2.5 text-xs font-sans text-slate-300 focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">ACR Host prefix</label>
            <input
              type="text"
              value={registryPrefix}
              onChange={(e) => setRegistryPrefix(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded py-1.5 px-2.5 text-xs font-sans text-slate-300 focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider block">App Service web name</label>
            <input
              type="text"
              value={webAppName}
              onChange={(e) => setWebAppName(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded py-1.5 px-2.5 text-xs font-sans text-slate-300 focus:outline-none focus:border-blue-500 transition-all"
            />
          </div>
        </div>
      </div>

      {/* Generated Live Mock Screens block */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mock Screen 1: Azure Portal Resources */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col">
          {/* Mock Browser Header */}
          <div className="bg-slate-950 p-2 border-b border-slate-800 flex justify-between items-center flex-shrink-0">
            <div className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-500/70" />
              <span className="h-2 w-2 rounded-full bg-amber-500/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
            </div>
            <div className="bg-slate-900 px-2.5 py-0.5 rounded border border-slate-800/60 text-[10px] font-mono text-slate-400 w-1/2 text-center truncate">
              portal.azure.com/#resourcegroup/rg-student-management-prod
            </div>
            <div className="w-5" />
          </div>

          {/* Azure Panel Mock Interface */}
          <div className="p-3 bg-slate-950 flex-1 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
              <div>
                <span className="text-[9px] text-slate-400 font-mono">Resource Group</span>
                <h4 className="text-xs font-bold text-white font-sans mt-0.5">rg-student-management-prod</h4>
              </div>
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono">
                Status: Active
              </span>
            </div>

            <div className="space-y-1.5">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Active Resources In Inventory</span>
              
              {/* ACR row */}
              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-850">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-cyan-600/10 text-cyan-400 rounded">
                    <Layers className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold font-sans text-white">{registryPrefix}.azurecr.io</div>
                    <div className="text-[9px] text-slate-500 font-mono">Container Registry (Basic SKU)</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-cyan-400">Pushed image: v943</span>
                </div>
              </div>

              {/* App Service row */}
              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-850">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-emerald-600/10 text-emerald-400 rounded">
                    <Globe className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold font-sans text-white">{webAppName}.azurewebsites.net</div>
                    <div className="text-[9px] text-slate-500 font-mono">Linux App Service (Runtime: Java 17)</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-emerald-400">Running v943</span>
                </div>
              </div>

              {/* Postgres row */}
              <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-850">
                <div className="flex items-center gap-2">
                  <div className="p-1 bg-indigo-600/10 text-indigo-400 rounded">
                    <Database className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold font-sans text-white">app-student-db.postgres.database.azure.com</div>
                    <div className="text-[9px] text-slate-500 font-mono">Flexible PostgreSQL (Standard_D2s_v3)</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono text-indigo-400">Linked: Spring Profile prod</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mock Screen 2: Certified Pipeline Summary */}
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col">
          {/* Mock Browser Header */}
          <div className="bg-slate-950 p-2 border-b border-slate-800 flex justify-between items-center flex-shrink-0">
            <div className="flex gap-1">
              <span className="h-2 w-2 rounded-full bg-rose-500/70" />
              <span className="h-2 w-2 rounded-full bg-amber-500/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
            </div>
            <div className="bg-slate-900 px-2.5 py-0.5 rounded border border-slate-800/60 text-[10px] font-mono text-slate-400 w-1/2 text-center truncate">
              dev.azure.com/devops-internship/student-system/_build
            </div>
            <div className="w-5" />
          </div>

          {/* DevOps Run Mock Interface */}
          <div className="p-3 bg-slate-950 flex-1 flex flex-col justify-between space-y-3">
            <div className="flex items-start justify-between border-b border-slate-800/80 pb-2">
              <div>
                <span className="text-[9px] text-slate-500 font-mono">Pipeline Run #20260717.1</span>
                <h4 className="text-xs font-bold text-white font-sans mt-0.5">Push on main: Added postgres profiles</h4>
                <div className="flex items-center gap-1 text-slate-400 mt-1">
                  <Calendar className="h-3 w-3 text-slate-500" />
                  <span className="text-[10px] font-mono">{currentDateStr}</span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded text-[9px] font-mono font-bold flex items-center gap-1">
                  <ShieldCheck className="h-3 w-3" /> SUCCESS
                </span>
                <span className="text-[9px] text-slate-500 font-mono">Duration: 7m 42s</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Deployment Metadata Details</span>
              <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                <div className="p-1.5 bg-slate-900 rounded border border-slate-850">
                  <span className="text-slate-500">ENGINEER:</span>
                  <div className="text-white font-bold mt-0.5 truncate">{studentName}</div>
                </div>
                <div className="p-1.5 bg-slate-900 rounded border border-slate-850">
                  <span className="text-slate-500">ID:</span>
                  <div className="text-white font-bold mt-0.5 truncate">{internId}</div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-500/5 p-2 rounded border border-emerald-500/10 text-center">
              <p className="text-[11px] text-emerald-400 font-sans leading-normal">
                ✓ Certified Azure DevOps pipeline run verifying code, building Docker images, and completing Zero-Downtime deploy!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Required Screenshots Checklist for Students */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-xl">
        <h3 className="text-sm font-bold text-white font-sans mb-1.5">Required Screenshots Checklist</h3>
        <p className="text-xs text-slate-400 font-sans mb-3 leading-relaxed">
          For successful submission of your **CodeAlpha DevOps Internship** report, you must capture the following exact screens from your subscription. Here are specific guidelines on what to present:
        </p>

        <div className="space-y-2">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex items-start gap-2.5">
            <span className="h-4.5 w-4.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/30 flex items-center justify-center font-mono text-[11px] flex-shrink-0 mt-0.5">1</span>
            <div>
              <h4 className="text-xs font-bold text-white font-sans">Azure DevOps Pipeline Successful Multi-Stage Run</h4>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-normal">
                Capture the central summary page of your pipeline after a commit. It must show a **Green Checkmark** and clearly list the stages in order: **CI - Compile, Test & Quality**, **CI - Build & Publish Docker Image**, and **CD - Production Deployment**.
              </p>
              <span className="text-[10px] font-mono text-blue-400 mt-1 block">📌 Point Target: Evaluators look for automated triggers and stage mappings.</span>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex items-start gap-2.5">
            <span className="h-4.5 w-4.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 flex items-center justify-center font-mono text-[11px] flex-shrink-0 mt-0.5">2</span>
            <div>
              <h4 className="text-xs font-bold text-white font-sans">Azure Container Registry (ACR) Repositories</h4>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-normal">
                Log into Azure Portal, search for your ACR, and click on **Repositories** in the sidebar. Select your repository `student-management-system` and capture the tags screen showing your custom tag and `latest` pointing to the same active SHA hash.
              </p>
              <span className="text-[10px] font-mono text-cyan-400 mt-1 block">📌 Point Target: Evaluators verify proper tag alignment and registry authentication.</span>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex items-start gap-2.5">
            <span className="h-4.5 w-4.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-[11px] flex-shrink-0 mt-0.5">3</span>
            <div>
              <h4 className="text-xs font-bold text-white font-sans">Spring Boot Actuator Health Probe Output</h4>
              <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-normal">
                Open a new browser tab and navigate to `https://&lt;your-web-app&gt;.azurewebsites.net/actuator/health`. Capture the raw JSON response showing {"{\"status\":\"UP\"}"}. This proves that your Java environment booted, connected to Postgres, and is healthy.
              </p>
              <span className="text-[10px] font-mono text-emerald-400 mt-1 block">📌 Point Target: Evaluators confirm active Spring Boot backend integration.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Build Badges Section */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-xl space-y-3">
        <div>
          <h3 className="text-sm font-bold text-white font-sans">Interactive Build Badges</h3>
          <p className="text-xs text-slate-400 font-sans mt-0.5">Customize your pipeline shields and copy the markdown code to beautify your repository's landing page.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Build Badge (Passing)</span>
            <div className="flex items-center gap-2.5">
              <img src="https://img.shields.io/badge/Azure_DevOps-Build_Passing-brightgreen?logo=azure-pipelines&style=flat-square" alt="Azure DevOps Badge" />
              <button
                onClick={() => handleCopyBadge('[![Build Status](https://img.shields.io/badge/Azure_DevOps-Build_Passing-brightgreen?logo=azure-pipelines&style=flat-square)](https://dev.azure.com/)', 'b1')}
                className="flex items-center gap-1 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 text-[10px] px-2 py-1 rounded"
              >
                {copiedBadge === 'b1' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>Copy Markdown</span>
              </button>
            </div>
          </div>

          <div className="p-3 bg-slate-950 rounded-lg border border-slate-850 space-y-2">
            <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">DevOps Internship Status Badge</span>
            <div className="flex items-center gap-2.5">
              <img src="https://img.shields.io/badge/CodeAlpha-DevOps_Internship-blueviolet?style=flat-square" alt="Internship Badge" />
              <button
                onClick={() => handleCopyBadge('[![CodeAlpha DevOps](https://img.shields.io/badge/CodeAlpha-DevOps_Internship-blueviolet?style=flat-square)](https://codealpha.in)', 'b2')}
                className="flex items-center gap-1 bg-slate-900 border border-slate-800 hover:bg-slate-850 text-slate-300 text-[10px] px-2 py-1 rounded"
              >
                {copiedBadge === 'b2' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                <span>Copy Markdown</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
