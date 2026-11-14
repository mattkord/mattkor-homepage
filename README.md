# mattkor.com — Student Developer Portfolio

A responsive, single-page portfolio site for Matthew Kordylewsk, designed as the homepage for `mattkor.com`.

## Local preview in VS Code

1. Extract this project and open the folder in Visual Studio Code.
2. Open `index.html` in a browser. Alternatively, use the VS Code **Live Server** extension for auto-refresh; no Python packages are required.
3. Edit `index.html` for your name, introduction, project cards, and GitHub URL.
4. Edit `styles.css` for colors, spacing, and the design.
5. `script.js` powers project filtering and updates the footer year.

## Upload to GitHub

Make a **new repository** such as `mattkor-homepage` (don't overwrite `PracticeTestGenerator`). Set it private or public. In the VS Code terminal within this folder:

```powershell
git init -b main
git add .
git commit -m "Create personal portfolio homepage"
git remote add origin https://github.com/mattkord/mattkor-homepage.git
git push -u origin main
```

If using a different repository name, adjust the URL accordingly. If Git complains that the remote already exists, inspect `git remote -v` and use `git remote set-url origin ...` as appropriate.

## Deploy to Render

1. Render Dashboard → **New → Static Site**.
2. Connect the `mattkor-homepage` GitHub repository.
3. Branch: `main`.
4. Root directory: blank (if the files are at the repository root).
5. Build command: `echo "Static site ready"`.
6. Publish directory: `.` (single period).
7. Create Static Site and test the assigned `*.onrender.com` address.
8. In the Static Site **Settings → Custom Domains**, add `mattkor.com`. Render should also add `www.mattkor.com` and redirect www to the root.
9. In Porkbun DNS for mattkor.com, use the records **shown in Render**. Typically: root (blank host) **A** record to `216.24.57.1` (if instructed by Render), and `www` **CNAME** to your *new homepage static site's* `*.onrender.com` hostname. Remove conflicting root/www parking records (often `pixie.porkbun.com`), but leave `quiz` CNAME untouched. Do not delete unrelated mail DNS records.
10. Return to Render and click **Verify**. Wait for DNS and SSL to become ready.

Render Docs: https://render.com/docs/static-sites and https://render.com/docs/custom-domains

**Important:** Don't point `mattkor.com` to your quiz service. The homepage gets its own Render Static Site, while `quiz.mattkor.com` continues to point to the existing FastAPI Web Service.

## Editing or adding a project

In `index.html` under `<div class="project-grid">`, duplicate one of the `<article class="project-card ...">` cards. Set `data-status="live"` for finished projects or `data-status="planned"` for work in progress; the filter buttons use this attribute. Update the title, description, links, technology tags, and status pill. Update the manual `01 PROJECT LIVE` label near the section heading when adding more live projects.

When you make changes, run `git add .`, `git commit -m "..."`, `git push`. Render automatically deploys the latest commit if auto-deploy is enabled.

## Privacy note

This site is public. Avoid publishing personal contact information, school details, private repositories, or sensitive files unless you deliberately want them available to everyone. The GitHub profile link currently points to `github.com/mattkord`.
