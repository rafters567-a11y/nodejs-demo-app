# Interview Questions

## 1. What is CI/CD?
**Continuous Integration** means developers merge code often, and each change is automatically
built and tested. **Continuous Delivery** keeps every passing build ready to release, usually with
a manual approval. **Continuous Deployment** releases every passing build automatically.

## 2. How do GitHub Actions work?
A workflow is a YAML file in `.github/workflows/`. An **event** (such as a push) triggers it. The
workflow has **jobs**, each job runs on a **runner**, and each job has **steps** that run shell
commands (`run`) or reusable actions (`uses`).

## 3. What are runners?
Machines that execute jobs. **GitHub-hosted** runners (Ubuntu, Windows, macOS) give a fresh VM for
each job. **Self-hosted** runners are your own machines, useful for special hardware or private networks.

## 4. Difference between jobs and steps
| Jobs | Steps |
|---|---|
| Groups of steps | Single tasks inside a job |
| Run in parallel by default; ordered with `needs` | Run one after another |
| Each gets its own runner | Share the job's runner and filesystem |

## 5. How to secure secrets in GitHub Actions?
Store them in GitHub Secrets (repository, environment or organization level) and never in code.
Use access tokens instead of passwords, with the minimum permissions. Don't print them (masking
is not foolproof), rotate them regularly, pin third-party actions to a commit SHA, and protect
production environments with required reviewers. OIDC can replace long-lived cloud keys.

## 6. How to handle deployment errors?
Gate deployment behind tests (`needs`), run health checks after deploying, read the logs
(`if: always()` or `if: failure()`), send notifications, and roll back to the last good image tag.
Tagging images with the commit SHA makes rollback easy.

## 7. Explain the Docker build-push workflow
Check out the code, log in to the registry, set up Buildx, build the image from the Dockerfile,
tag it, and push it. Servers then pull that tag and run it.

## 8. How can you test a CI/CD pipeline locally?
Use [`act`](https://github.com/nektos/act), which runs workflows in Docker containers on your
machine (`act push --secret-file .secrets`, keeping that file out of Git). Also run `npm test` and
`docker build` by hand, and lint the YAML with `actionlint`. `act` doesn't match GitHub's runners
exactly, so confirm with a real run.
