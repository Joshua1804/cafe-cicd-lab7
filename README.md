# Lab 7 – CI/CD with Jenkins & GitHub Actions

Demo app: **Bean & Pipeline Café**, a static cafe website (`src/`).
Both pipelines do the same thing: **test → build → package → deploy → smoke test**.

```
L7/
├── src/                      cafe website (HTML/CSS/JS + menu.json)
├── scripts/build.js          build: src -> dist, stamps BUILD_VERSION in the footer
├── scripts/site.test.js      automated tests (node:test, no dependencies)
├── Dockerfile                multi-stage: test+build in node, serve with nginx
├── Jenkinsfile               Jenkins pipeline
├── jenkins/                  local Jenkins (docker compose) with Docker access
└── .github/workflows/ci-cd.yml   GitHub Actions pipeline
```

## Run locally
```bash
npm test
BUILD_VERSION=local npm run build
docker build -t cafe-website . && docker run -p 8081:80 cafe-website   # http://localhost:8081
```

## Jenkins pipeline
Stages: Checkout → Test → Build (archives `dist/`) → Docker Build → Deploy (container on port 8081) → Smoke Test.

1. `docker compose -f jenkins/docker-compose.yml up -d --build`
2. Open http://localhost:8080, get the password with `docker logs jenkins-lab7`, install suggested plugins.
3. New Item → **Pipeline** → *Pipeline script from SCM* → Git → your repo URL, script path `Jenkinsfile`.
4. Build Now. The site is deployed at http://localhost:8081.

Note: if your repo is private or local-only, point Jenkins at a path the container can see, or push to GitHub first.

## GitHub Actions pipeline
Jobs in `.github/workflows/ci-cd.yml`:

| Job | What it does | Runs on |
|-----|--------------|---------|
| `build-test` | `npm test`, `npm run build`, uploads site artifact | push + PR |
| `docker` | builds the image; pushes to GHCR on `main` | push + PR (push only on main) |
| `deploy` | deploys `dist/` to GitHub Pages | `main` only |
| `smoke-test` | curls the live URL | after deploy |

Setup:
1. **Make `L7` the root of its own GitHub repo** (`.github/` must be at repo root):
   ```bash
   cd L7 && git init -b main && git add . && git commit -m "Lab 7 cafe CI/CD"
   git remote add origin <your-repo-url> && git push -u origin main
   ```
2. Repo → Settings → Pages → Source: **GitHub Actions**.
3. Push to `main`; watch the Actions tab. The footer shows `gha-<run number>` so you can see which build is live.

## Demo script
1. Edit a price in `src/menu.json`, push → pipeline runs and deploys.
2. Set a price to `0` and push → the **Test** stage fails and nothing is deployed (CI protects production).
