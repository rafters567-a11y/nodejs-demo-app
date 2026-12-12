# Task 1: CI/CD Pipeline with GitHub Actions

A small Node.js (Express) app that is automatically tested, packaged as a Docker image,
pushed to DockerHub and verified on every push to `main`.

## Pipeline

`push to main` → **Test** → **Build and push** → **Deploy and verify**

| Job | What it does |
|---|---|
| Test | Installs dependencies with `npm ci` and runs `npm test` |
| Build and push | Builds the Docker image and pushes it to DockerHub, tagged `latest` and with the commit SHA |
| Deploy and verify | Pulls that exact image, runs it on the GitHub runner and checks `/health` |

Each job runs only if the previous one succeeds.

**Note:** the deploy step runs the container on a temporary GitHub-hosted runner to prove the
image works. It is not a permanent public server.

## Project structure

```
.github/workflows/main.yml   CI/CD pipeline
src/                         Application code
test/                        Tests (Node's built-in test runner)
Dockerfile                   Image definition
INTERVIEW_QUESTIONS.md       Answers to the task's interview questions
screenshots/                 Proof of pipeline runs
```

## Setup

1. Create a DockerHub access token with Read & Write permission.
2. In the GitHub repo, go to **Settings → Secrets and variables → Actions** and add
   `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN`.
3. Push to `main` and watch the run in the **Actions** tab.

## Run locally

```bash
npm ci
npm test
npm start          # http://localhost:3000

docker build -t nodejs-demo-app .
docker run -p 3000:3000 nodejs-demo-app
```
