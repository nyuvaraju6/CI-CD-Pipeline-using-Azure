import { TroubleshootItem } from '../types';

export const commonErrors: TroubleshootItem[] = [
  {
    id: 'err1',
    category: 'gradle',
    title: 'Gradle Build Failure: Java heap space (OutOfMemoryError)',
    errorLog: `> Compiling source files...
Exception in thread "main" java.lang.OutOfMemoryError: Java heap space
  at org.gradle.api.internal.tasks.compile.JdkJavaCompiler.execute(JdkJavaCompiler.java:54)
##[error]Error: The process '/app/gradlew' failed with exit code 1`,
    rootCause: 'The default memory allocation for the JVM running the Gradle compiler is too small for modern Spring Boot 3 projects in constrained environments.',
    solution: 'Configure the gradleOptions parameter in your azure-pipelines.yml file to allocate more memory, or create a gradle.properties file in your repository containing `org.gradle.jvmargs=-Xmx2048m -XX:MaxMetaspaceSize=512m` to increase heap size.'
  },
  {
    id: 'err2',
    category: 'docker',
    title: 'Docker Build: apk or apt-get networks time out',
    errorLog: `Step 6/12 : RUN apk update && apk add curl
WARNING: Retrying (Retry(total=4, connect=None, read=None, redirect=None, status=None))
  after connection broken by 'NewConnectionError('<urllib3.connection.HTTPSConnection object>: Failed to establish a new connection: [Errno -3] Temporary failure in name resolution')'
##[error]The command '/bin/sh -c apk update' returned a non-zero code: 1`,
    rootCause: 'The Docker daemon on the Azure DevOps self-hosted or virtual agent does not have proper DNS resolution to access the public internet during a build stage, or there is a local firewall block.',
    solution: 'Verify your Docker daemon configurations. If using self-hosted agents, ensure `/etc/docker/daemon.json` includes valid DNS servers (e.g., `{"dns": ["8.8.8.8", "1.1.1.1"]}`). For Azure hosted agents, simply retry the build as this is usually a transient Azure network issue.'
  },
  {
    id: 'err3',
    category: 'devops',
    title: 'Azure DevOps Pipeline: No hosted parallelism has been purchased',
    errorLog: `##[error]No hosted parallelism has been purchased or granted. To request a free parallel job, please fill out the following form https://aka.ms/azpipelines-parallelism-request`,
    rootCause: 'To prevent cryptocurrency mining abuse, Microsoft disables free pipeline runs on public/private repositories for newly created Azure DevOps organizations until you fill out a manual authorization request form.',
    solution: 'Either: 1) Fill out the official form at https://aka.ms/azpipelines-parallelism-request (takes 1-2 business days to approve). 2) Switch your pipeline to run on a local Self-Hosted Agent (Windows/Linux) which runs on your local machine and has no parallelism limits!'
  },
  {
    id: 'err4',
    category: 'appservice',
    title: 'Azure Web App: Container failing to boot & timing out (HTTP 502/504)',
    errorLog: `2026-07-17T11:04:12.194Z INFO  - Waiting for response to warmup request for container app-student-mgmt-prod...
2026-07-17T11:06:12.210Z ERROR - Container app-student-mgmt-prod for site app-student-mgmt-prod did not respond to HTTP pings on port: 80, failing site-start.
2026-07-17T11:06:15.542Z ERROR - Site app-student-mgmt-prod failed to start.`,
    rootCause: 'By default, Azure App Service expects web containers to listen on port 80. Since Spring Boot defaults to port 8080, App Service probes the wrong port and assumes the container has crashed.',
    solution: 'Go to your Azure Portal App Service -> Settings -> Configuration, and add an Environment Variable named `WEBSITES_PORT` with a value of `8080`. Save and restart the service. This redirects the internal health probes to port 8080.'
  },
  {
    id: 'err5',
    category: 'docker',
    title: 'Docker Push: Unauthorized access to registry (401)',
    errorLog: `The push refers to repository [acrstuentmgmtprod.azurecr.io/student-management-system]
Preparing...
unauthorized: authentication required
##[error]Error: The process '/usr/bin/docker' failed with exit code 1`,
    rootCause: 'The Docker Service Connection in Azure DevOps has expired, credentials have been rotated on the ACR, or the Azure Active Directory principal lacks "AcrPush" role permissions on the resource.',
    solution: 'Navigate to Project Settings -> Service Connections -> Azure-ACR-Service-Connection. Click "Edit" and click "Verify". Ensure that "Admin User" is enabled in ACR or that the Service Principal has the "AcrPush" IAM Role assigned inside the Azure Portal!'
  },
  {
    id: 'err6',
    category: 'appservice',
    title: 'Spring Boot Database Connectivity: Connection refused',
    errorLog: `org.postgresql.util.PSQLException: Connection to localhost:5432 refused. Check that the hostname and port are correct and that the postmaster is accepting TCP/IP connections.
  at org.postgresql.core.v3.ConnectionFactoryImpl.openConnectionImpl(ConnectionFactoryImpl.java:319)
##[error]Application startup failed.`,
    rootCause: 'The Spring Boot container was deployed with local profiles, attempting to connect to a PostgreSQL database on "localhost" inside its own container instead of connecting to the external Azure Postgres DB.',
    solution: 'Ensure that the environment variable `DB_HOST` is supplied to your Azure App Service. In your App Service -> Configuration, set `DB_HOST=app-student-db.postgres.database.azure.com` (and correct credentials), and make sure `SPRING_PROFILES_ACTIVE=prod` to trigger production database profiles!'
  }
];
