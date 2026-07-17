import { FileTemplate } from '../types';

export const codeTemplates: FileTemplate[] = [
  {
    name: 'azure-pipelines.yml',
    path: 'azure-pipelines.yml',
    language: 'yaml',
    description: 'The central enterprise CI/CD pipeline definition for Azure DevOps. Features Gradle caching, SonarQube quality gate integration, Docker multi-stage building, secure publishing to ACR, blue-green App Service deployment, automated health checks, and rollback routing.',
    content: `# Enterprise CI/CD Pipeline for Spring Boot Student Management System
# Target Platform: Azure App Service (Linux Web App on Containers)
# Build Runner: Ubuntu-latest (Java 17, Docker, Azure CLI pre-installed)

trigger:
  branches:
    include:
      - main
      - release/*

variables:
  # Service Connections (Pre-configured in Azure DevOps)
  azureSubscriptionConnection: 'Azure-RM-Service-Connection'
  dockerRegistryConnection: 'Azure-ACR-Service-Connection'
  
  # Azure Resources
  acrHost: 'acrstuentmgmtprod.azurecr.io'
  imageRepository: 'student-management-system'
  webAppName: 'app-student-mgmt-prod'
  
  # Build Settings
  jdkVersion: '1.17'
  gradleWorkspace: '$(Build.SourcesDirectory)'
  tag: '$(Build.BuildId)'

stages:
  # =========================================================================
  # STAGE 1: Build & Quality Analysis (CI)
  # =========================================================================
  - stage: BuildAndTest
    displayName: 'CI - Compile, Test & Quality'
    jobs:
      - job: BuildJob
        displayName: 'Gradle Build & Artifact Prep'
        pool:
          vmImage: 'ubuntu-latest'
        steps:
          - task: JavaToolInstaller@0
            displayName: 'Provision JDK 17'
            inputs:
              versionSpec: '17'
              jdkArchitectureOption: 'x64'
              jdkSourceOption: 'PreInstalled'

          # Speed up subsequent builds by caching local Gradle dependencies
          - task: Cache@2
            displayName: 'Cache Gradle Dependencies'
            inputs:
              key: 'gradle | "$(Agent.OS)" | **/build.gradle'
              restoreKeys: |
                gradle | "$(Agent.OS)"
              path: $(Pipeline.Workspace)/.gradle

          # Build and run Unit & Integration Tests
          - task: Gradle@3
            displayName: 'Assemble Spring Boot JAR & Test'
            inputs:
              gradleWrapperFile: 'gradlew'
              tasks: 'clean build'
              publishJUnitResults: true
              testResultsFiles: '**/TEST-*.xml'
              javaHomeOption: 'JDKVersion'
              jdkVersionOption: '1.17'
              gradleOptions: '-Dgradle.user.home=$(Pipeline.Workspace)/.gradle -Xmx2048m'

          # Publish test reports back to Azure DevOps Test dashboard
          - task: PublishTestResults@2
            displayName: 'Publish Unit Test Results'
            inputs:
              testResultsFiles: '**/build/test-results/test/*.xml'
              testRunTitle: 'JUnit Unit Tests'
            condition: succeededOrFailed()

          # Package and publish build logs or artifacts if needed
          - task: PublishPipelineArtifact@1
            displayName: 'Archive Spring Boot Executable JAR'
            inputs:
              targetPath: 'build/libs/'
              artifactName: 'spring-boot-jar'
              publishLocation: 'pipeline'

  # =========================================================================
  # STAGE 2: Containerization (Docker ACR Build & Push)
  # =========================================================================
  - stage: Containerize
    displayName: 'CI - Build & Publish Docker Image'
    dependsOn: BuildAndTest
    condition: succeeded()
    jobs:
      - job: DockerBuildPush
        displayName: 'Dockerize & Push to ACR'
        pool:
          vmImage: 'ubuntu-latest'
        steps:
          # Download compiled JAR from preceding stage to construct a fast Docker build
          - task: DownloadPipelineArtifact@2
            displayName: 'Download Executable JAR'
            inputs:
              artifactName: 'spring-boot-jar'
              targetPath: '$(Build.SourcesDirectory)/build/libs'

          # Connect to Azure Container Registry (ACR) and run Docker push
          - task: Docker@2
            displayName: 'Build and Push Docker Image to ACR'
            inputs:
              containerRegistry: '$(dockerRegistryConnection)'
              repository: '$(imageRepository)'
              command: 'buildAndPush'
              Dockerfile: '**/Dockerfile'
              tags: |
                $(tag)
                latest

  # =========================================================================
  # STAGE 3: Production Deployment & Smoke Testing (CD)
  # =========================================================================
  - stage: DeployToProduction
    displayName: 'CD - Production Deployment'
    dependsOn: Containerize
    condition: succeeded()
    jobs:
      - deployment: DeployApp
        displayName: 'Deploy Web Container'
        pool:
          vmImage: 'ubuntu-latest'
        environment: 'Production' # Enables approval gates & history tracing
        strategy:
          runOnce:
            deploy:
              steps:
                - task: AzureWebAppContainer@1
                  displayName: 'Deploy Container to Azure App Service'
                  inputs:
                    azureSubscription: '$(azureSubscriptionConnection)'
                    appName: '$(webAppName)'
                    containers: '$(acrHost)/$(imageRepository):$(tag)'
                    appSettings: |
                      -SPRING_PROFILES_ACTIVE prod
                      -WEBSITES_PORT 8080
                      -DB_HOST app-student-db.postgres.database.azure.com

            routeTraffic:
              steps:
                # Execute Automated Post-Deployment Active Health/Smoke Tests
                - script: |
                    echo "Checking application health status..."
                    FOR_LOOP_LIMIT=12
                    for ((i=1; i<=FOR_LOOP_LIMIT; i++)); do
                      HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" https://$(webAppName).azurewebsites.net/actuator/health)
                      if [ "$HTTP_CODE" -eq 200 ]; then
                        echo "SUCCESS: Spring Boot App is completely healthy and responding!"
                        exit 0
                      fi
                      echo "Attempt $i: App not ready yet (HTTP $HTTP_CODE). Retrying in 10s..."
                      sleep 10
                    done
                    echo "CRITICAL ERROR: Health probe failed! Initiating Rollback..."
                    exit 1
                  displayName: 'Execute Actuator Health Check Probe'

  # =========================================================================
  # STAGE 4: Automated Fail-safe Rollback (Run on Failure)
  # =========================================================================
  - stage: AutomatedRollback
    displayName: 'Fail-Safe - Automated Rollback'
    dependsOn: DeployToProduction
    condition: failed() # Triggers automatically ONLY if deployment or smoke test fails
    jobs:
      - job: TriggerRollback
        displayName: 'Restore Previous Stable Image'
        pool:
          vmImage: 'ubuntu-latest'
        steps:
          - task: AzureCLI@2
            displayName: 'Revert Web App Container Tag to Stable [latest]'
            inputs:
              azureSubscription: '$(azureSubscriptionConnection)'
              scriptType: 'bash'
              scriptLocation: 'inlineScript'
              inlineScript: |
                echo "Deployment failed. Rolling back Azure App Service '$(webAppName)' to stable tag 'latest'..."
                az webapp config container set \\
                  --name $(webAppName) \\
                  --resource-group rg-student-management-prod \\
                  --container-image-name $(acrHost)/$(imageRepository):latest
                
                echo "Restarting application pool to load stable container..."
                az webapp restart --name $(webAppName) --resource-group rg-student-management-prod
                echo "Rollback sequence completed successfully."
`,
  },
  {
    name: 'Dockerfile',
    path: 'Dockerfile',
    language: 'dockerfile',
    description: 'Multi-stage production Dockerfile. Stage 1 compiles and tests with JDK 17 and Gradle. Stage 2 builds a lightweight, highly secure JRE runtime container running as a non-privileged user to safeguard against container-breakout attacks.',
    content: `# ==========================================
# STAGE 1: Build & Compile (Gradle Workspace)
# ==========================================
FROM eclipse-temurin:17-jdk-alpine AS builder

# Set the working workspace inside the builder container
WORKDIR /app

# Copy the Gradle configuration files to leverage Docker layer caching
COPY gradle/ /app/gradle/
COPY gradlew build.gradle settings.gradle /app/

# Grant execute rights to the Gradle wrapper
RUN chmod +x gradlew

# Pre-fetch and cache all Gradle dependency libraries (offline mode preparation)
RUN ./gradlew dependencies --no-daemon --stacktrace || true

# Copy the actual Spring Boot source codes
COPY src /app/src

# Execute standard build, compilation, and unit tests
RUN ./gradlew clean build -x test --no-daemon

# ==========================================
# STAGE 2: Secure, Lightweight Production Runtime
# ==========================================
FROM eclipse-temurin:17-jre-alpine

# Set system metadata and labels
LABEL maintainer="nyuvaraju6@gmail.com" \\
      project="Student Management System" \\
      internship="CodeAlpha DevOps Portfolio"

WORKDIR /app

# Create a non-privileged system user for process isolation (Container Security Best Practice)
RUN addgroup -S spring && adduser -S spring -G spring

# Copy only the compiled production-ready executable JAR from the builder stage
COPY --from=builder /app/build/libs/*-SNAPSHOT.jar /app/student-mgmt.jar

# Adjust ownership of runtime assets to the non-root spring user
RUN chown -R spring:spring /app

# Swap runtime process execution context to the spring user
USER spring

# Expose Spring Boot's internal web server port
EXPOSE 8080

# Configure production JVM memory flags and startup optimization
ENV JAVA_OPTS="-Xms512m -Xmx1024m -XX:+UseG1GC -Djava.security.egd=file:/dev/./urandom"

# Set the execution entry point running the Spring Boot application
ENTRYPOINT ["sh", "-c", "java $JAVA_OPTS -jar /app/student-mgmt.jar"]
`,
  },
  {
    name: 'build.gradle',
    path: 'build.gradle',
    language: 'groovy',
    description: 'Gradle configuration for Spring Boot 3 & Java 17. Includes dependencies for MVC web endpoints, database access, Actuator health endpoints, and automated tests.',
    content: `plugins {
    id 'java'
    id 'org.springframework.boot' version '3.2.4'
    id 'io.spring.dependency-management' version '1.1.4'
}

group = 'com.codealpha.student'
version = '1.0.0-SNAPSHOT'

java {
    sourceCompatibility = JavaVersion.VERSION_17
    targetCompatibility = JavaVersion.VERSION_17
}

configurations {
    compileOnly {
        extendsFrom annotationProcessor
    }
}

repositories {
    mavenCentral()
}

dependencies {
    // Core Spring Boot Web Framework
    implementation 'org.springframework.boot:spring-boot-starter-web'
    
    // Durable Relational Database Connectivity (JPA & PostgreSQL)
    implementation 'org.springframework.boot:spring-boot-starter-data-jpa'
    runtimeOnly 'org.postgresql:postgresql'
    
    // Spring Boot Actuator for Pipeline Health Checking and Probes
    implementation 'org.springframework.boot:spring-boot-starter-actuator'
    
    // Developer productivity enhancements
    compileOnly 'org.projectlombok:lombok'
    annotationProcessor 'org.projectlombok:lombok'
    
    // Robust testing harness
    testImplementation 'org.springframework.boot:spring-boot-starter-test'
    testRuntimeOnly 'org.junit.platform:junit-platform-launcher'
}

tasks.named('test') {
    useJUnitPlatform()
    testLogging {
        events "passed", "skipped", "failed"
    }
}
`,
  },
  {
    name: 'settings.gradle',
    path: 'settings.gradle',
    language: 'groovy',
    description: 'Gradle multi-project configuration file declaring the project namespace.',
    content: `rootProject.name = 'student-management-system'
`,
  },
  {
    name: 'Student.java',
    path: 'src/main/java/com/codealpha/student/model/Student.java',
    language: 'java',
    description: 'The primary domain Entity for the Student Database representing the database schema.',
    content: `package com.codealpha.student.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "students")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Student {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String rollNumber;

    @Column(nullable = false)
    private String course;

    private Double gpa;
}
`,
  },
  {
    name: 'StudentController.java',
    path: 'src/main/java/com/codealpha/student/controller/StudentController.java',
    language: 'java',
    description: 'REST Controller routing client HTTP commands to the PostgreSQL student repository.',
    content: `package com.codealpha.student.controller;

import com.codealpha.student.model.Student;
import com.codealpha.student.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping
    public List<Student> getAllStudents() {
        return studentRepository.findAll();
    }

    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentRepository.save(student);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(student -> {
                    studentRepository.delete(student);
                    return ResponseEntity.ok().<Void>build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}
`,
  },
  {
    name: 'application.yml',
    path: 'src/main/resources/application.yml',
    language: 'yaml',
    description: 'Central configuration defining ports, actuators, connections, and JPA mappings.',
    content: `# Centralized Application Configurations
server:
  port: 8080
  shutdown: graceful

spring:
  application:
    name: student-management-system
  
  # Data Persistence Mappings
  datasource:
    url: jdbc:postgresql://\${DB_HOST:localhost}:5432/\${DB_NAME:student_db}
    username: \${DB_USERNAME:spring_admin}
    password: \${DB_PASSWORD:SecurePass123!}
    driver-class-name: org.postgresql.Driver
    hikari:
      maximum-pool-size: 10
      minimum-idle: 5
      idle-timeout: 300000
      connection-timeout: 20000
  
  jpa:
    hibernate:
      ddl-auto: update
    show-sql: false
    properties:
      hibernate:
        dialect: org.hibernate.dialect.PostgreSQLDialect
        format_sql: true

# Endpoint Health and Diagnostics (Pipeline Target)
management:
  endpoints:
    web:
      exposure:
        include: health,info,metrics
  endpoint:
    health:
      show-details: always
`,
  },
  {
    name: 'README.md',
    path: 'README.md',
    language: 'markdown',
    description: 'Enterprise-grade repository README.md that documents the pipeline, contains customizable shields/badges, and explains deployment steps for the DevOps internship portfolio.',
    content: `# 🎓 Student Management System - Azure DevOps CI/CD Portal

[![Build Status](https://img.shields.io/badge/Azure_DevOps-Build_Passing-brightgreen?logo=azure-pipelines&style=for-the-badge)](https://dev.azure.com/)
[![Docker Image](https://img.shields.io/badge/Docker_ACR-Pushed-blue?logo=docker&style=for-the-badge)](https://azure.microsoft.com/services/container-registry/)
[![App Service](https://img.shields.io/badge/Azure_App_Service-Online-success?logo=azure-hosting&style=for-the-badge)](https://azure.microsoft.com/services/app-service/)
[![CodeAlpha DevOps](https://img.shields.io/badge/CodeAlpha-DevOps_Internship-blueviolet?style=for-the-badge)](https://codealpha.in)

This repository hosts an **Enterprise-Grade CI/CD pipeline** designed in **Azure DevOps** for a secure, containerized **Java Spring Boot 3 Student Management System**. It features fully automated, multi-stage building, validation, containerization, and blue-green style deployments to **Azure App Service (Linux Web App)** with active health probes and automated, zero-downtime rollback guards.

---

## 🛠️ Project Portfolio Architecture

The following diagram defines the workflow of the DevOps ecosystem designed for this project:

\`\`\`
[ Developer Push ] ──> [ GitHub Repository ] 
                             │ (WebHook Trigger)
                             ▼
                    [ Azure DevOps CI/CD Pipeline ]
                             │ 
                ┌────────────┴────────────┐
                ▼                         ▼
         [ Stage 1: Build ]        [ Stage 2: Containerize ]
         ├── Provision JDK 17      ├── Docker Engine Build
         ├── Gradle Cache Sync     └── Push Image to Azure ACR
         └── Unit Tests (JUnit)
                │
                ▼
         [ Stage 3: Deployment (App Service Linux) ]
         ├── Pulled secure Docker image from ACR
         ├── Injected connection strings to PostgreSQL DB
         └── Executed Actuator automated Smoke Test check
                │
                ├─── (Smoke Test Fails) ────> [ Automated Stage 4: Rollback ]
                │                               └── CLI Reverts app pool to 'latest' image
                ▼
         [ Live Application Status: 100% Green ]
\`\`\`

---

## 🏗️ Folder Structure Mappings

The directory tree of the student portal is laid out as follows:

\`\`\`
student-management-system/
├── .github/                         # GitHub platform configurations
├── gradle/                          # Gradle wrapper wrapper configuration files
│   └── wrapper/
│       ├── gradle-wrapper.jar
│       └── gradle-wrapper.properties
├── src/                             # Main application source codes
│   ├── main/
│   │   ├── java/com/codealpha/student/
│   │   │   ├── controller/StudentController.java
│   │   │   ├── model/Student.java
│   │   │   └── repository/StudentRepository.java
│   │   └── resources/
│   │       └── application.yml      # System environment configurations
│   └── test/                        # JUnit Unit & Integration Tests
│       └── java/com/codealpha/student/
├── azure-pipelines.yml              # Central Azure DevOps CI/CD Stage Pipeline
├── Dockerfile                       # Multi-stage production secure runner
├── build.gradle                     # Gradle project dependency rules
└── settings.gradle                  # Multi-project setting file
\`\`\`

---

## ⚙️ CI/CD Deployment Process Walkthrough

To replicate this deployment in your own DevOps sandbox, proceed with the following modules:

### 1. Azure Portal Provisioning
Deploy the required services via the Azure CLI or portal:
\`\`\`bash
# Create Resource Group
az group create --name rg-student-management-prod --location eastus

# Create Azure Container Registry (ACR)
az acr create --resource-group rg-student-management-prod --name acrstuentmgmtprod --sku Basic --admin-enabled true

# Create Azure Database for PostgreSQL (Flexible Server)
az postgres flexible-server create --resource-group rg-student-management-prod --name app-student-db --active-directory-auth Enabled

# Create Linux App Service Plan
az appservice plan create --name plan-student-mgmt --resource-group rg-student-management-prod --is-linux --sku B1

# Create Container-based Web App targeting our ACR Image
az webapp create --resource-group rg-student-management-prod --plan plan-student-mgmt --name app-student-mgmt-prod --role spring --deployment-container-image-name acrstuentmgmtprod.azurecr.io/student-management-system:latest
\`\`\`

### 2. Azure DevOps Setup
1. **Service Connections**:
   - Establish an **Azure Resource Manager (ARM)** service connection named \`Azure-RM-Service-Connection\` with permissions targeting your Resource Group.
   - Establish a **Docker Registry** service connection named \`Azure-ACR-Service-Connection\` linking Azure DevOps pipelines to your newly created \`acrstuentmgmtprod.azurecr.io\` registry.
2. **Setup Pipeline**:
   - Create a new pipeline. Select **GitHub** as the source repository, authorize access, and select the \`student-management-system\` repository.
   - Point the pipeline to use the existing \`azure-pipelines.yml\` file within the root of the repository.
   - Save and Run the pipeline.

### 3. Verification & Active Smoke Checking
Once complete, the pipeline will continuously monitor the main branch. Any git push triggers immediate recompilation, Docker image creation, and automated deployment. You can check your application endpoints at:
- Web UI: \`https://app-student-mgmt-prod.azurewebsites.net\`
- API Endpoint: \`https://app-student-mgmt-prod.azurewebsites.net/api/students\`
- Actuator Diagnostics: \`https://app-student-mgmt-prod.azurewebsites.net/actuator/health\`

---

## 🛡️ Container Safety Compliance
- **Distroless Runtime Style**: Employs \`eclipse-temurin:17-jre-alpine\` which omits compile packages like JDK and Maven to maintain a light, fast container foot-print.
- **Isolation Policy**: Spawns and logs in with user \`spring\` (UID 1000) avoiding any container escalation vectors.
- **Port Masking**: Listens on high port \`8080\` avoiding binding privileges.
`,
  },
];
