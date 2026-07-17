export interface FileTemplate {
  name: string;
  path: string;
  language: string;
  content: string;
  description: string;
}

export interface PipelineStage {
  id: string;
  name: string;
  description: string;
  status: 'idle' | 'running' | 'success' | 'failed';
  duration: string;
  logs: string[];
}

export interface AzureResource {
  name: string;
  service: string;
  tier: string;
  purpose: string;
  monthlyCost: number;
  icon: string;
}

export interface TroubleshootItem {
  id: string;
  category: 'gradle' | 'docker' | 'devops' | 'appservice';
  title: string;
  errorLog: string;
  rootCause: string;
  solution: string;
}

export interface GuideStep {
  title: string;
  commands?: string[];
  instructions: string[];
  proTip?: string;
}

export interface GuideSection {
  id: string;
  title: string;
  description: string;
  steps: GuideStep[];
}
