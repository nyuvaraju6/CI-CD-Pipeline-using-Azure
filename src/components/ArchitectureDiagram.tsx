import React, { useState } from 'react';
import { GitBranch, Terminal, ShieldAlert, Cpu, CheckCircle2, ChevronRight, Play } from 'lucide-react';

interface DiagramNode {
  id: string;
  label: string;
  sub: string;
  icon: React.ReactNode;
  color: string;
  details: string[];
  x: number;
  y: number;
}

export default function ArchitectureDiagram() {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const nodes: DiagramNode[] = [
    {
      id: 'developer',
      label: 'Developer Push',
      sub: 'Local Git Repo',
      icon: <Terminal className="h-5 w-5" />,
      color: 'bg-slate-700 text-white border-slate-600',
      details: [
        'Command: git push origin main',
        'Repository: Student Management System',
        'Security: SSH or PAT token validated',
        'Payload: Java source, build files, Dockerfile, azure-pipelines.yml'
      ],
      x: 50,
      y: 120
    },
    {
      id: 'github',
      label: 'GitHub Repo',
      sub: 'Source Control Hub',
      icon: <GitBranch className="h-5 w-5" />,
      color: 'bg-gray-900 text-white border-gray-700',
      details: [
        'Repository Host: GitHub.com',
        'Webhook Trigger: JSON payload emitted to Azure DevOps',
        'Event: push on branch [main]',
        'Security: Signed Webhook Signature (SHA256 HMAC)'
      ],
      x: 230,
      y: 120
    },
    {
      id: 'azure_devops',
      label: 'Azure DevOps',
      sub: 'CI/CD Pipeline Engine',
      icon: <Cpu className="h-5 w-5" />,
      color: 'bg-blue-600 text-white border-blue-500',
      details: [
        'Pipeline Config: azure-pipelines.yml',
        'Runner: Hosted Ubuntu-latest VM',
        'Stage 1: Compile & Unit Tests (Gradle, JDK 17)',
        'Stage 2: Package JAR & Build Docker Image',
        'Stage 3: Deployment Webhook & active Health Check'
      ],
      x: 430,
      y: 120
    },
    {
      id: 'acr',
      label: 'Azure ACR',
      sub: 'Secure Registry',
      icon: <CheckCircle2 className="h-5 w-5" />,
      color: 'bg-cyan-600 text-white border-cyan-500',
      details: [
        'Endpoint: acrstuentmgmtprod.azurecr.io',
        'Auth: Service connection with AcrPush/AcrPull roles',
        'Tagging strategy: BuildID & latest',
        'Vulnerability: Automated container static scanning'
      ],
      x: 630,
      y: 50
    },
    {
      id: 'app_service',
      label: 'Azure App Service',
      sub: 'Linux Container Host',
      icon: <Play className="h-5 w-5" />,
      color: 'bg-emerald-600 text-white border-emerald-500',
      details: [
        'Container Runtime: Java 17 Web JRE',
        'Port: 8080 (WEBSITES_PORT)',
        'Connection: Azure Postgres Database',
        'Diagnostics: Spring Boot Actuator health endpoint'
      ],
      x: 630,
      y: 190
    },
    {
      id: 'rollback',
      label: 'Automated Rollback',
      sub: 'Fail-Safe Recovery',
      icon: <ShieldAlert className="h-5 w-5" />,
      color: 'bg-rose-600 text-white border-rose-500',
      details: [
        'Triggers: Smoke/Health Check Failure (HTTP != 200)',
        'Action: Azure CLI command sets container back to previous tag',
        'Downtime: 0 seconds (Immediate slot swap or pool restart)',
        'Alerting: Emits failure to Azure DevOps dashboard'
      ],
      x: 820,
      y: 120
    }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 relative overflow-hidden shadow-2xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-3 border-b border-slate-800 pb-3">
        <div>
          <h3 className="text-base font-bold text-white font-sans tracking-tight">Enterprise CI/CD Workflow</h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-mono">
            Interactive architecture map of our Spring Boot Azure DevOps Pipeline. Hover over nodes to inspect configurations.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-[10px] font-mono">
          <span className="flex items-center gap-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            CI Trigger (Push)
          </span>
          <span className="flex items-center gap-1 bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-500 animate-pulse"></span>
            Registry Upload
          </span>
          <span className="flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
            CD Release
          </span>
        </div>
      </div>

      <div className="relative w-full overflow-x-auto select-none min-h-[300px]">
        {/* SVG Connectors */}
        <svg className="absolute top-0 left-0 w-[950px] h-[260px] pointer-events-none hidden md:block">
          <defs>
            <marker id="arrow-blue" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#3b82f6" />
            </marker>
            <marker id="arrow-cyan" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#06b6d4" />
            </marker>
            <marker id="arrow-emerald" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#10b981" />
            </marker>
            <marker id="arrow-rose" markerWidth="10" markerHeight="10" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
              <path d="M0,0 L0,6 L9,3 z" fill="#f43f5e" />
            </marker>
          </defs>

          {/* Developer to GitHub */}
          <path d="M165,120 L210,120" stroke="#3b82f6" strokeWidth="2.5" markerEnd="url(#arrow-blue)" strokeDasharray="5,5" className="animate-[dash_20s_linear_infinite]" />
          
          {/* GitHub to Azure DevOps */}
          <path d="M345,120 L410,120" stroke="#3b82f6" strokeWidth="2.5" markerEnd="url(#arrow-blue)" />
          
          {/* Azure DevOps to ACR (Upward angle) */}
          <path d="M545,110 L610,65" stroke="#06b6d4" strokeWidth="2.5" markerEnd="url(#arrow-cyan)" />
          
          {/* Azure DevOps to App Service (Downward angle) */}
          <path d="M545,130 L610,175" stroke="#10b981" strokeWidth="2.5" markerEnd="url(#arrow-emerald)" />

          {/* ACR to App Service (Pull) */}
          <path d="M685,90 L685,150" stroke="#06b6d4" strokeWidth="2" markerEnd="url(#arrow-cyan)" strokeDasharray="3,3" />

          {/* App Service to Rollback Stage (On Failure) */}
          <path d="M745,190 L800,140" stroke="#f43f5e" strokeWidth="2" markerEnd="url(#arrow-rose)" strokeDasharray="4,4" />
        </svg>

        {/* Nodes Grid */}
        <div className="relative md:w-[950px] w-full min-h-[250px] flex flex-col md:block gap-4 py-2">
          {nodes.map((node) => (
            <div
              key={node.id}
              className="md:absolute cursor-pointer transition-all duration-300 transform hover:scale-105"
              style={{
                left: `${node.x}px`,
                top: `${node.y - 45}px`,
              }}
              onMouseEnter={() => setActiveNode(node.id)}
              onMouseLeave={() => setActiveNode(null)}
              onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
            >
              <div className={`flex items-center gap-2 p-2.5 rounded-lg border ${node.color} w-full md:w-[170px] shadow-md`}>
                <div className="p-1 bg-black/25 rounded flex-shrink-0">
                  {node.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold font-sans truncate">{node.label}</div>
                  <div className="text-[10px] opacity-75 font-mono truncate">{node.sub}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Node Description Details */}
      <div className="mt-3 border-t border-slate-800 pt-3">
        {activeNode ? (
          (() => {
            const node = nodes.find(n => n.id === activeNode);
            return (
              <div className="bg-slate-950 p-3 rounded-lg border border-blue-500/30 animate-fade-in">
                <div className="flex items-center gap-1.5 text-blue-400 font-bold text-xs mb-2 font-sans">
                  <ChevronRight className="h-3.5 w-3.5" />
                  <span>Configuring {node?.label} ({node?.sub})</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px] font-mono text-slate-300">
                  {node?.details.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2 bg-slate-900 px-2.5 py-1.5 rounded border border-slate-800">
                      <span className="text-blue-500 select-none">❯</span>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()
        ) : (
          <div className="bg-slate-950/50 p-2.5 rounded border border-slate-800/50 text-center">
            <p className="text-xs text-slate-500 font-mono">
              💡 Hover over any stage in the flow above to view its enterprise configuration secrets, ports, and protocols.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
