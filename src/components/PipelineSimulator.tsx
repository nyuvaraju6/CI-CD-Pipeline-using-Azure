import { useState, useEffect, useRef } from 'react';
import { Play, CheckCircle2, XCircle, AlertTriangle, RefreshCw, Terminal, Clock, ShieldAlert } from 'lucide-react';

interface LogLine {
  text: string;
  type: 'info' | 'success' | 'error' | 'warning' | 'cmd';
}

export default function PipelineSimulator() {
  const [simulationType, setSimulationType] = useState<'success' | 'docker_fail' | 'deploy_fail'>('success');
  const [isRunning, setIsRunning] = useState(false);
  const [currentStageIndex, setCurrentStageIndex] = useState(-1);
  const [stageStatuses, setStageStatuses] = useState<('idle' | 'running' | 'success' | 'failed')[]>([
    'idle', 'idle', 'idle', 'idle'
  ]);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const consoleEndRef = useRef<HTMLDivElement | null>(null);

  const stages = [
    { id: 'compile', name: 'Gradle Compile & JUnit', desc: 'Installs JDK 17, compiles Java code, and runs tests.' },
    { id: 'containerize', name: 'Dockerize & Push to ACR', desc: 'Runs multi-stage Docker build and pushes image to acrstuentmgmtprod.' },
    { id: 'deploy', name: 'Deploy to App Service', desc: 'Configures container tags and triggers target app instance pool.' },
    { id: 'rollback', name: 'Fail-safe Rollback', desc: 'Restores the previous stable image if health check probes fail.' }
  ];

  // Helper to append a single log line
  const addLog = (text: string, type: 'info' | 'success' | 'error' | 'warning' | 'cmd' = 'info') => {
    setLogs((prev) => [...prev, { text, type }]);
  };

  // Autoscroll terminal
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [logs]);

  // Start the custom simulation
  const handleStartSimulation = () => {
    if (isRunning) return;
    setIsRunning(true);
    setLogs([]);
    setCurrentStageIndex(0);
    setStageStatuses(['running', 'idle', 'idle', 'idle']);
  };

  // Reset the simulation state
  const handleResetSimulation = () => {
    setIsRunning(false);
    setCurrentStageIndex(-1);
    setStageStatuses(['idle', 'idle', 'idle', 'idle']);
    setLogs([]);
  };

  useEffect(() => {
    if (currentStageIndex === -1 || !isRunning) return;

    let timer: NodeJS.Timeout;
    const executeStage = async () => {
      if (currentStageIndex === 0) {
        // Stage 1: Gradle Build & Test
        addLog('##[section]Starting: Stage 1 - Gradle Compile & JUnit Testing', 'cmd');
        addLog('Agent Name: Hosted Agent (ubuntu-latest)');
        addLog('System Version: Alpine VM 2.4.0');
        addLog('Java Version: Provisioning JDK 17 via JavaToolInstaller@0...', 'info');
        
        timer = setTimeout(() => {
          addLog('Found Pre-installed JDK 17 (Eclipse Temurin).', 'success');
          addLog('Restoring Gradle dependencies cache from S3/Azure Blob...', 'info');
          addLog('Cache Restored successfully (42 MB). Saving 45 seconds.', 'success');
          addLog('$ ./gradlew clean build', 'cmd');
          addLog('Starting a Gradle Daemon, 1 incompatible Daemon could not be reused...');
          addLog(':clean UP-TO-DATE');
          addLog(':compileJava SUCCESS');
          addLog(':processResources SUCCESS');
          addLog(':classes SUCCESS');
          addLog(':compileTestJava SUCCESS');
          addLog(':test SUCCESS');
          addLog('  ✔ com.codealpha.student.controller.StudentControllerTest.testCreateStudent [PASS]');
          addLog('  ✔ com.codealpha.student.controller.StudentControllerTest.testGetStudentById [PASS]');
          addLog('  ✔ com.codealpha.student.model.StudentTest.testStudentBuilderMethod [PASS]');
          addLog('BUILD SUCCESSFUL in 8s', 'success');
          addLog('Publishing Unit Test Reports to Azure DevOps Workspace...', 'info');
          addLog('Archive JAR executable published as pipeline artifact "spring-boot-jar".', 'success');
          addLog('##[section]Finished: Stage 1 - Gradle Compile & JUnit Testing', 'success');

          setStageStatuses(['success', 'running', 'idle', 'idle']);
          setCurrentStageIndex(1);
        }, 3500);

      } else if (currentStageIndex === 1) {
        // Stage 2: Dockerize & Push to ACR
        timer = setTimeout(() => {
          addLog('##[section]Starting: Stage 2 - Dockerize & Push to ACR', 'cmd');
          addLog('Downloading executable JAR from prior stage workspace...', 'info');
          addLog('File downloaded: spring-boot-jar/student-mgmt-1.0.0-SNAPSHOT.jar', 'success');
          addLog('$ docker build --no-cache -t acrstuentmgmtprod.azurecr.io/student-management-system:943 .', 'cmd');
          addLog('Step 1/11 : FROM eclipse-temurin:17-jdk-alpine AS builder -> Pulling registry cache');
          addLog('Step 2/11 : WORKDIR /app -> Created workspace');
          addLog('Step 3/11 : COPY gradle/ /app/gradle/ -> Cached');
          addLog('Step 4/11 : RUN ./gradlew dependencies -> Local cached libraries loaded successfully');
          addLog('Step 8/11 : FROM eclipse-temurin:17-jre-alpine -> Pulling minimal runtime container');
          addLog('Step 9/11 : RUN addgroup -S spring && adduser -S spring -G spring -> Isolated execution user');
          addLog('Step 10/11 : COPY --from=builder /app/build/libs/*.jar /app/student-mgmt.jar -> Copying optimized production package');
          addLog('Step 11/11 : USER spring -> Dropped permissions safely');

          if (simulationType === 'docker_fail') {
            addLog('$ docker push acrstuentmgmtprod.azurecr.io/student-management-system:943', 'cmd');
            addLog('The push refers to repository [acrstuentmgmtprod.azurecr.io/student-management-system]', 'warning');
            addLog('An error occurred during docker push: unauthorized: authentication required', 'error');
            addLog('Error: Docker pushed failed with status code 401. Double check your Registry Service Connection settings.', 'error');
            addLog('##[error]Process failed. Ending pipeline run prematurely.', 'error');
            setStageStatuses(['success', 'failed', 'idle', 'idle']);
            setIsRunning(false);
          } else {
            addLog('Successfully built Docker container: acrstuentmgmtprod.azurecr.io/student-management-system:943 (68 MB)', 'success');
            addLog('$ docker push acrstuentmgmtprod.azurecr.io/student-management-system:943', 'cmd');
            addLog('Pushed layers to acrstuentmgmtprod registry successfully.', 'success');
            addLog('Layer 1/3: 2c19... Pushed');
            addLog('Layer 2/3: 3d4a... Pushed');
            addLog('Layer 3/3: 4a2b... Pushed');
            addLog('Tag latest successfully set on ACR image.', 'success');
            addLog('##[section]Finished: Stage 2 - Dockerize & Push to ACR', 'success');

            setStageStatuses(['success', 'success', 'running', 'idle']);
            setCurrentStageIndex(2);
          }
        }, 4000);

      } else if (currentStageIndex === 2) {
        // Stage 3: Deploy to App Service
        timer = setTimeout(() => {
          addLog('##[section]Starting: Stage 3 - Deploy to Azure App Service', 'cmd');
          addLog('Resolving Azure Subscription Connection parameters...', 'info');
          addLog('Service Principal App ID: *******-d843-4121-a472-********', 'info');
          addLog('Target Web App Host: app-student-mgmt-prod', 'info');
          addLog('Target Image Reference: acrstuentmgmtprod.azurecr.io/student-management-system:943', 'info');
          addLog('Updating container configuration pools and environment parameters...', 'info');
          addLog('WEBSITES_PORT configured on App Service to 8080.', 'success');
          addLog('SPRING_PROFILES_ACTIVE active environment flag set to "prod".', 'success');
          addLog('Executing Azure Container Service deployment refresh...', 'info');
          addLog('Web app restarted. Triggering warm-up probes... (Limit: 12 attempts)', 'warning');

          let attempt = 1;
          const runProbes = setInterval(() => {
            if (simulationType === 'deploy_fail') {
              if (attempt <= 3) {
                addLog(`Probe Attempt ${attempt}/12: Target app-student-mgmt-prod not ready (HTTP 502 Bad Gateway). Retrying in 2s...`, 'warning');
                attempt++;
              } else {
                clearInterval(runProbes);
                addLog('CRITICAL: Probe Attempt 4/12 failed (Connection Timeout). Container pool crashed or port 8080 mismatch.', 'error');
                addLog('##[error]Deployment smoke testing failed! App Service is unresponsive.', 'error');
                setStageStatuses(['success', 'success', 'failed', 'running']);
                setCurrentStageIndex(3); // Go to rollback!
              }
            } else {
              if (attempt <= 2) {
                addLog(`Probe Attempt ${attempt}/12: Target app-student-mgmt-prod warming up (HTTP 503 Service Unavailable).`, 'info');
                attempt++;
              } else {
                clearInterval(runProbes);
                addLog('Probe Attempt 3/12: Health check probe returned HTTP 200 OK.', 'success');
                addLog('Spring Boot Active Health status is completely 100% healthy!', 'success');
                addLog('Application is fully live at: https://app-student-mgmt-prod.azurewebsites.net', 'success');
                addLog('##[section]Finished: Stage 3 - CD Production Deployment', 'success');
                setStageStatuses(['success', 'success', 'success', 'idle']);
                setIsRunning(false);
              }
            }
          }, 1500);

        }, 3000);

      } else if (currentStageIndex === 3) {
        // Stage 4: Automated Rollback (triggered if deploy failed)
        timer = setTimeout(() => {
          addLog('##[section]Starting Stage 4: Automated Fail-Safe Rollback', 'cmd');
          addLog('CRITICAL ALERT: Preceding stage failed. Invoking rollback CLI hook.', 'warning');
          addLog('$ az webapp config container set --name app-student-mgmt-prod --resource-group rg-student-management-prod --container-image-name acrstuentmgmtprod.azurecr.io/student-management-system:latest', 'cmd');
          addLog('Reverting container registry target reference to previous tag: [latest]...', 'info');
          addLog('Container tag reset to latest stable version completed successfully.', 'success');
          addLog('$ az webapp restart --name app-student-mgmt-prod --resource-group rg-student-management-prod', 'cmd');
          addLog('Restarting App Service pool to flush current dead process...', 'info');
          addLog('Waiting for stable container boot check...', 'info');
          addLog('Stable Container Probe check: HTTP 200 OK (Previous version running).', 'success');
          addLog('Emergency Rollback completed successfully. Production environment stabilized.', 'success');
          addLog('##[section]Finished Stage 4: Automated Fail-Safe Rollback', 'success');
          setStageStatuses(['success', 'success', 'failed', 'success']);
          setIsRunning(false);
        }, 4000);
      }
    };

    executeStage();

    return () => {
      clearTimeout(timer);
    };
  }, [currentStageIndex, isRunning, simulationType]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 bg-slate-900/50 p-4 rounded-xl border border-slate-800">
      {/* Simulation Controls Panel */}
      <div className="lg:col-span-1 space-y-3">
        <div>
          <h3 className="text-base font-bold text-white font-sans">Pipeline Live Simulator</h3>
          <p className="text-[11px] text-slate-400 mt-0.5 font-sans leading-normal">
            Demonstrate how the pipeline runs in real-time, handling successes, failures, and automated rollbacks automatically.
          </p>
        </div>

        {/* Path Selection */}
        <div className="space-y-1.5">
          <label className="text-[11px] font-mono font-bold text-slate-300">Choose Deployment Scenario:</label>
          <div className="grid grid-cols-1 gap-1.5">
            <button
              onClick={() => !isRunning && setSimulationType('success')}
              disabled={isRunning}
              className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-left transition-all ${
                simulationType === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <CheckCircle2 className="h-4.5 w-4.5 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold font-sans">1. Golden Success Path</div>
                <div className="text-[10px] opacity-75 mt-0.5 leading-normal">Build, test, push, and deploy successfully with active health probes passing.</div>
              </div>
            </button>

            <button
              onClick={() => !isRunning && setSimulationType('docker_fail')}
              disabled={isRunning}
              className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-left transition-all ${
                simulationType === 'docker_fail'
                  ? 'bg-rose-500/10 border-rose-500 text-rose-400'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <XCircle className="h-4.5 w-4.5 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold font-sans">2. Docker Build Failure</div>
                <div className="text-[10px] opacity-75 mt-0.5 leading-normal">Gradle build succeeds, but ACR credentials fail, stopping the pipeline.</div>
              </div>
            </button>

            <button
              onClick={() => !isRunning && setSimulationType('deploy_fail')}
              disabled={isRunning}
              className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-left transition-all ${
                simulationType === 'deploy_fail'
                  ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                  : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
              }`}
            >
              <ShieldAlert className="h-4.5 w-4.5 flex-shrink-0" />
              <div>
                <div className="text-xs font-bold font-sans">3. Smoke Failure & Rollback</div>
                <div className="text-[10px] opacity-75 mt-0.5 leading-normal">Deployment finishes, but health probe times out, triggering rollback stage.</div>
              </div>
            </button>
          </div>
        </div>

        {/* Action Button Group */}
        <div className="flex gap-1.5 pt-1">
          {!isRunning ? (
            <button
              onClick={handleStartSimulation}
              className="flex-1 flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs py-2 px-3 rounded-lg transition-all shadow-md active:scale-95"
            >
              <Play className="h-3.5 w-3.5" />
              Run DevOps Pipeline
            </button>
          ) : (
            <button
              onClick={handleResetSimulation}
              className="flex-1 flex items-center justify-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-2 px-3 rounded-lg transition-all shadow-md active:scale-95"
            >
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              Stop / Reset Run
            </button>
          )}
          <button
            onClick={handleResetSimulation}
            disabled={!logs.length}
            className="p-2 bg-slate-950 hover:bg-slate-850 text-slate-400 border border-slate-800 rounded-lg transition-all disabled:opacity-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Pipeline Stage Progress Indicators */}
        <div className="border-t border-slate-800 pt-3 space-y-1.5">
          <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest block">Active Run Checklist</span>
          {stages.map((st, index) => {
            const status = stageStatuses[index];
            return (
              <div
                key={st.id}
                className={`flex items-start gap-2 p-1.5 rounded border transition-all ${
                  status === 'running'
                    ? 'bg-blue-500/5 border-blue-500/30'
                    : status === 'success'
                    ? 'bg-emerald-500/5 border-emerald-500/20'
                    : status === 'failed'
                    ? 'bg-rose-500/5 border-rose-500/20'
                    : 'bg-transparent border-transparent opacity-40'
                }`}
              >
                <div className="mt-0.5">
                  {status === 'idle' && <div className="h-3.5 w-3.5 rounded-full border-2 border-slate-700" />}
                  {status === 'running' && <RefreshCw className="h-3.5 w-3.5 text-blue-500 animate-spin" />}
                  {status === 'success' && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />}
                  {status === 'failed' && <XCircle className="h-3.5 w-3.5 text-rose-500" />}
                </div>
                <div className="min-w-0">
                  <div className={`text-xs font-bold font-sans ${status === 'running' ? 'text-blue-400' : 'text-slate-300'}`}>{st.name}</div>
                  <div className="text-[10px] text-slate-400 truncate">{st.desc}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Terminal View Container */}
      <div className="lg:col-span-2 flex flex-col h-[400px] lg:h-auto bg-black rounded-xl overflow-hidden border border-slate-800">
        {/* Terminal Header */}
        <div className="flex justify-between items-center bg-slate-950 px-3 py-2 border-b border-slate-900 flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <Terminal className="h-3.5 w-3.5 text-blue-500" />
            <span className="text-xs font-mono font-bold text-slate-300">Azure DevOps Agent Console</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock className="h-3 w-3 text-slate-500" />
            <span className="text-[10px] font-mono text-slate-400">
              {isRunning ? 'Pipeline execution in progress...' : 'Idle. Awaiting trigger.'}
            </span>
            <div className="flex gap-1.5 ml-1.5">
              <span className="h-2 w-2 rounded-full bg-rose-500/70" />
              <span className="h-2 w-2 rounded-full bg-amber-500/70" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/70" />
            </div>
          </div>
        </div>

        {/* Live Logs Scrolling */}
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-1 bg-slate-950 leading-relaxed text-slate-300 select-text">
          {logs.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-3 opacity-60">
              <Terminal className="h-8 w-8 text-slate-700 animate-pulse" />
              <div>
                <p className="text-slate-400 font-sans font-bold">Interactive Console Sandbox</p>
                <p className="text-[11px] text-slate-500 font-sans mt-0.5">Select a deployment scenario on the left and click "Run DevOps Pipeline" to stream automated live build & deploy logs.</p>
              </div>
            </div>
          ) : (
            logs.map((log, index) => {
              let textClass = 'text-slate-300';
              if (log.type === 'cmd') textClass = 'text-blue-400 font-bold border-l-2 border-blue-500 pl-2 mt-2';
              else if (log.type === 'success') textClass = 'text-emerald-400 font-medium';
              else if (log.type === 'warning') textClass = 'text-amber-400';
              else if (log.type === 'error') textClass = 'text-rose-400 font-bold bg-rose-950/20 px-1.5 rounded border border-rose-900/30';

              return (
                <div key={index} className={`whitespace-pre-wrap break-all ${textClass}`}>
                  {log.text}
                </div>
              );
            })
          )}
          <div ref={consoleEndRef} />
        </div>
      </div>
    </div>
  );
}
