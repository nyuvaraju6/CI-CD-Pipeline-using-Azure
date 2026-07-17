import { GuideSection } from '../types';

export const guides: GuideSection[] = [
  {
    id: 'azure-portal',
    title: '1. Azure Portal Setup',
    description: 'Learn how to log into the Microsoft Azure Portal and provision all the fundamental cloud assets required for hosting the Student Management System. We will use the Azure CLI or Azure Web Portal.',
    steps: [
      {
        title: 'Step 1: Resource Group Creation',
        instructions: [
          'A Resource Group is a logical container that groups together related Azure assets for simple billing and deletion.',
          'Log in to the Azure Portal (https://portal.azure.com).',
          'In the search bar, look for "Resource Groups" and click Create.',
          'Name the group "rg-student-management-prod" and select your closest geographical region (e.g., East US).'
        ],
        commands: [
          '# Login to your Azure CLI terminal',
          'az login',
          '',
          '# Create the resource group globally in your preferred region',
          'az group create --name rg-student-management-prod --location eastus'
        ],
        proTip: 'Always name your resource groups with a prefix like "rg-" and append the environment name (e.g., "-prod", "-dev") to follow enterprise naming standards!'
      },
      {
        title: 'Step 2: Provision Azure Container Registry (ACR)',
        instructions: [
          'ACR is a private Docker registry where Azure stores and manages your secure container images.',
          'Search for "Container Registries" in the Portal and click Create.',
          'Select the resource group "rg-student-management-prod" we just made.',
          'Registry Name: "acrstuentmgmtprod" (Must be globally unique and alphanumeric).',
          'Select the "Basic" Pricing Tier (extremely cost-efficient for learning/internships).',
          'Navigate to the "Access Keys" tab after creation and enable "Admin User".'
        ],
        commands: [
          '# Create an ACR instance with the CLI',
          'az acr create \\',
          '  --resource-group rg-student-management-prod \\',
          '  --name acrstuentmgmtprod \\',
          '  --sku Basic \\',
          '  --admin-enabled true'
        ],
        proTip: 'Enabling "Admin User" allows simple login using username and access key. For enterprise setups, we disable admin user and rely solely on Azure DevOps Service Connection (Service Principal IAM roles) for higher security.'
      },
      {
        title: 'Step 3: Provision Linux App Service Plan & Web App',
        instructions: [
          'The App Service Plan defines the physical hardware resources (CPU/RAM) hosting our Web App, while the Web App hosts our containerized Spring Boot app.',
          'Search for "App Services" and click Create -> Web App.',
          'Select resource group "rg-student-management-prod".',
          'Name your Web App "app-student-mgmt-prod" (Must be globally unique).',
          'Publish Option: Select "Container" (We are deploying our custom Docker image).',
          'Operating System: "Linux".',
          'Region: Same as your Resource Group (e.g., East US).',
          'App Service Plan: Create a new plan named "plan-student-mgmt". Select Tier: "B1" or "F1" (Free/Shared) to minimize costs.'
        ],
        commands: [
          '# Create the App Service Plan in Linux mode',
          'az appservice plan create \\',
          '  --name plan-student-mgmt \\',
          '  --resource-group rg-student-management-prod \\',
          '  --is-linux \\',
          '  --sku B1',
          '',
          '# Create the Web App inside the plan, pointing to a dummy container (it will be overwritten by the pipeline later)',
          'az webapp create \\',
          '  --resource-group rg-student-management-prod \\',
          '  --plan plan-student-mgmt \\',
          '  --name app-student-mgmt-prod \\',
          '  --deployment-container-image-name mcr.microsoft.com/azuredocs/aci-helloworld:latest'
        ],
        proTip: 'By starting with a lightweight dummy image (like aci-helloworld), you ensure the App Service boots successfully. The Azure DevOps Pipeline will push our custom Spring Boot image and update the container reference automatically upon every push!'
      }
    ]
  },
  {
    id: 'azure-devops',
    title: '2. Azure DevOps Setup',
    description: 'Connect your GitHub repository to your Azure DevOps Organization and configure the central pipeline workspace.',
    steps: [
      {
        title: 'Step 1: Create Organization & Project',
        instructions: [
          'Navigate to Azure DevOps Services (https://dev.azure.com) and log in with your Microsoft Account.',
          'Click "New Organization" on the left menu if you do not have one. Name it (e.g., "devops-internship-portfolio").',
          'Once inside, click "Create Project" on the top right.',
          'Project Name: "student-management-system".',
          'Visibility: "Private" (ideal for private coursework/internal projects) or "Public".',
          'Click Create to initialize your project dashboard!'
        ],
        proTip: 'Each project contains its own boards, pipelines, repositories, and test plans. For internships, keeping a public repository makes it easier to showcase to your evaluators.'
      },
      {
        title: 'Step 2: Enable Multi-Stage Pipeline Access',
        instructions: [
          'Go to Project Settings (bottom-left corner of your project page).',
          'Under the Pipeline section, click on "Settings".',
          'Ensure the setting "Disable creation of classic build and release pipelines" is turned ON. We use modern, professional YAML pipelines (Multi-Stage) to represent Infrastructure as Code (IaC).'
        ],
        proTip: 'YAML Pipelines are the industry standard. Avoid the old Azure DevOps Classic UI Editor, as professional organizations manage pipelines inside Git repositories alongside their source code!'
      }
    ]
  },
  {
    id: 'service-connections',
    title: '3. Service Connection Configuration',
    description: 'Service Connections are secure pathways that allow Azure DevOps to safely talk to external resources (like GitHub and Azure Resource Manager) without exposing hardcoded passwords or API tokens.',
    steps: [
      {
        title: 'Step 1: Setup GitHub Service Connection',
        instructions: [
          'Open your Azure DevOps Project and navigate to Project Settings (bottom-left).',
          'Click on "Service connections" under the Pipelines header.',
          'Click "New service connection" and select "GitHub" from the list.',
          'Select "OAuth" or "Personal Access Token" (PAT) authentication. OAuth is highly recommended because it is instantaneous and handles token lifecycles automatically.',
          'Click "Authorize" and authenticate via your GitHub account. Give the connection a clean name: "GitHub-Service-Connection".',
          'Tick "Grant access permission to all pipelines" and click Save.'
        ],
        proTip: 'Setting up a secure Service Connection prevents having to store GitHub tokens inside pipeline variables. Azure DevOps manages OAuth handshakes securely.'
      },
      {
        title: 'Step 2: Setup Azure Resource Manager (ARM) Connection',
        instructions: [
          'This connection authorizes Azure DevOps to deploy directly into your Azure Portal Subscription.',
          'Click "New service connection" -> "Azure Resource Manager".',
          'Select "Service Principal (automatic)" (simplest, safest, and default option).',
          'Choose your Azure Subscription, Resource Group (rg-student-management-prod), and grant access permissions.',
          'Give it the exact name: "Azure-RM-Service-Connection". (This matches the variable inside our azure-pipelines.yml!).',
          'Click Save. Azure DevOps will register a secure Service Principal in Azure Active Directory (Entra ID) with Contributor access.'
        ],
        proTip: 'If your automatic connection fails due to subscription restrictions, ask your Azure Account Administrator to grant you "Owner" or "User Access Administrator" roles on the subscription, or create a Service Principal manually using "Service Principal (manual)"!'
      },
      {
        title: 'Step 3: Setup Docker Registry Connection',
        instructions: [
          'This connection authorizes Azure DevOps to log into, build, and push Docker containers to your Azure Container Registry.',
          'Click "New service connection" -> "Docker Registry".',
          'Registry Type: Select "Azure Container Registry".',
          'Subscription: Select your subscription.',
          'Azure Container Registry: Select "acrstuentmgmtprod" from the dropdown.',
          'Connection Name: Name it "Azure-ACR-Service-Connection" (This matches the connection variable in our azure-pipelines.yml).',
          'Check "Grant access permission to all pipelines" and click Save.'
        ],
        proTip: 'Under the hood, this creates a secure daemon tunnel. During the pipeline run, the "Docker@2" task pulls credentials dynamically from this connection to log in to ACR (equivalent to docker login) without leakage!'
      }
    ]
  },
  {
    id: 'acr-app-service',
    title: '4. ACR & App Service Integration',
    description: 'Ensure Azure App Service is configured to continuously pull newer tags from Azure Container Registry when updated by the pipeline.',
    steps: [
      {
        title: 'Step 1: Configure App Service Settings',
        instructions: [
          'Navigate to your Web App "app-student-mgmt-prod" in the Azure Portal.',
          'On the left-side panel, select "Settings" -> "Configuration" (or "Environment variables" depending on the Azure Portal view).',
          'We need to add our core port mappings. Click "New application setting" (or Add button).',
          'Name: "WEBSITES_PORT", Value: "8080". (This tells App Service that our Spring Boot app inside the container listens on port 8080 instead of standard 80).',
          'Name: "SPRING_PROFILES_ACTIVE", Value: "prod". (Tells Spring Boot to run with database-driven production settings).',
          'Click Save at the top to commit settings.'
        ],
        proTip: 'WEBSITES_PORT is a reserved environment variable. By default, Azure App Service probes port 80 or 8080. If your app listens on another port, App Service will experience a container timeout. Explicitly declaring WEBSITES_PORT=8080 solves this completely!'
      },
      {
        title: 'Step 2: Enable Continuous Deployment (CD Webhooks)',
        instructions: [
          'In your App Service panel, navigate to "Deployment" -> "Deployment Center".',
          'Under Settings, ensure the Source is set to "Container Registry" and Container Type is "Azure Container Registry".',
          'Ensure continuous deployment webhook is set to "On" if you want Azure App Service to automatically pull newer images when ACR tags are updated.',
          'Or, let the Azure DevOps Pipeline handle the explicit trigger using the "AzureWebAppContainer@1" task (as configured in our YAML!). This is the preferred enterprise practice as it provides detailed logs inside Azure DevOps.'
        ],
        proTip: 'Explicit trigger from the Azure DevOps Pipeline is more reliable and gives you single-pane visibility. You can see the exact release status, log outputs, and run smoke tests directly inside the pipeline, rather than hunting for webhook logs in the Azure Portal!'
      }
    ]
  }
];
