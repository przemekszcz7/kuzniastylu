# Klubowa Kuźnia Stylu - Premium Jewelry Showcase

A luxurious, high-contrast showcase website for hand-crafted chains, custom gold/silver jewelry, and premium blacksmithing artistry.

## 🚀 Preparing for Deployment on GitHub Pages

We have pre-configured a state-of-the-art **GitHub Actions** workflow under `.github/workflows/deploy.yml` that automates both **Continuous Integration (CI)** and **Continuous Deployment (CD)** to GitHub Pages.

### 1. How the Workflow Works
- **On Pull Requests:** The pipeline runs automatically to install dependencies, run code linters/TypeScript verification, and verify that the build compiles cleanly.
- **On Pushes to `main`/`master`:** In addition to verifying build integrity, the pipeline securely uploads the compiled `/dist` directory and deploys it live to **GitHub Pages** without requiring any manual API keys or passwords.

---

### 2. Activating GitHub Pages on Your Repo
To activate the automatic deployment pipeline, follow these simple steps once you upload this project to GitHub:

1. Open your repository page on **GitHub**.
2. Click on **Settings** (the gear icon at the top menu).
3. On the left sidebar under the **Code and automation** section, click on **Pages**.
4. Under **Build and deployment** -> **Source**, select **GitHub Actions** from the dropdown menu (instead of "Deploy from a branch").
5. Push a commit or trigger the workflow manually in the **Actions** tab of your repository. 

*The workflow will build, package, and deploy your site automatically!*

---

### 3. Note on Base URL (Subdirectory vs Custom Domain)

#### A. If using a Custom Domain (e.g., `www.twojadomena.pl`):
Add your custom domain in the **Settings** -> **Pages** menu on GitHub. No additional config is needed!

#### B. If using GitHub's Default URL (e.g., `https://your-username.github.io/your-repository-name/`):
Because Vite by default serves assets from the absolute root `/`, you need to set the `base` path in `vite.config.ts` to match your repository name:

1. Open `vite.config.ts`.
2. Add `base: '/your-repository-name/',` inside the return block of `defineConfig`:
   ```typescript
   export default defineConfig(() => {
     return {
       base: '/your-repository-name/', // <-- Add this line here
       plugins: [react(), tailwindcss()],
       // ... existing config
     }
   })
   ```
3. Commit and push your changes to redeploy.

---

## 🛠️ Development commands

- **Start Local Server:** `npm run dev`
- **Build Production Bundle:** `npm run build`
- **Lint & Type Check:** `npm run lint`
