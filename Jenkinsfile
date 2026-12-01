// Declarative Jenkins pipeline: Checkout -> Test -> Build -> Docker image -> Deploy -> Smoke test
pipeline {
    agent any

    environment {
        IMAGE      = 'cafe-website'
        CONTAINER  = 'cafe-website-jenkins'
        HOST_PORT  = '8081'
        BUILD_VERSION = "jenkins-${env.BUILD_NUMBER}"
    }

    options {
        timestamps()
        timeout(time: 10, unit: 'MINUTES')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Test') {
            agent { docker { image 'node:20-alpine'; reuseNode true } }
            steps {
                sh 'npm test'
            }
        }

        stage('Build') {
            agent { docker { image 'node:20-alpine'; reuseNode true } }
            steps {
                sh 'npm run build'
                archiveArtifacts artifacts: 'dist/**', fingerprint: true
            }
        }

        stage('Docker Build') {
            steps {
                sh 'docker build --build-arg BUILD_VERSION=$BUILD_VERSION -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .'
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f $CONTAINER || true
                    docker run -d --name $CONTAINER -p $HOST_PORT:80 $IMAGE:$BUILD_NUMBER
                '''
            }
        }

        stage('Smoke Test') {
            steps {
                sh '''
                    for i in 1 2 3 4 5; do
                      if curl -fs http://host.docker.internal:$HOST_PORT/ | grep -q "Bean &amp; Pipeline"; then
                        echo "Smoke test passed"; exit 0
                      fi
                      sleep 2
                    done
                    echo "Smoke test failed"; exit 1
                '''
            }
        }
    }

    post {
        success { echo "Deployed build ${env.BUILD_NUMBER} at http://localhost:${HOST_PORT}" }
        failure { echo 'Pipeline failed - check the stage logs above.' }
    }
}
