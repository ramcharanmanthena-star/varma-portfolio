# VARMA — Cinematic Portfolio Website

A 4-chapter cinematic portfolio inspired by dark movie-poster aesthetics, featuring layered cutout hero typography, an interactive amber-lit timeline, a curved 3D project amphitheatre, and a diagonal cream/crimson editorial showcase.

## Project Structure

```text
varma-portfolio/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    ├── portrait-cutout.png
    ├── project-eclipse.jpg
    └── project-corridor.jpg
```

## Open & Preview in VS Code

1. Extract `varma-portfolio-vscode.zip` and open the `varma-portfolio` folder in **VS Code**.
2. Install the **Live Server** extension (by Ritwick Dey) if you don't have it, then right-click `index.html` → **Open with Live Server**.

## Upload Safely to GitHub (via VS Code or Terminal)

> **Security Tip:** Never paste your GitHub password in chat or commit it to code. Sign in directly through VS Code's GitHub OAuth prompt or Git Credential Manager.

### Option A — One-Click Publish in VS Code
1. Open the **Source Control** tab (`Ctrl + Shift + G`).
2. Click **Publish to GitHub** and sign in via your browser when VS Code prompts you.
3. Choose a repository name (e.g., `varma-portfolio`) and select **Public**.
4. On GitHub, open **Settings → Pages → Source: Deploy from a branch (`main` / root)** to get your live website URL.

### Option B — Terminal Commands
```bash
git init
git add .
git commit -m "Initial commit: Varma cinematic portfolio"
git branch -M main
git remote add origin https://github.com/<your-github-username>/varma-portfolio.git
git push -u origin main
```
