FROM jenkins/jenkins:lts-jdk17
USER root
# Docker CLI so pipeline stages can talk to the host Docker daemon via the mounted socket
RUN apt-get update && apt-get install -y --no-install-recommends docker.io curl && rm -rf /var/lib/apt/lists/*
USER jenkins
RUN jenkins-plugin-cli --plugins workflow-aggregator git docker-workflow
