FROM jenkins/jenkins:lts-jdk17
USER root
# docker-cli: talks to the host Docker daemon via the mounted socket
# nodejs/npm: runs the test and build stages directly on the Jenkins agent
RUN apt-get update && apt-get install -y --no-install-recommends docker-cli nodejs npm curl && rm -rf /var/lib/apt/lists/*
USER jenkins
RUN jenkins-plugin-cli --plugins workflow-aggregator git
