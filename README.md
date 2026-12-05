# irah02.github.io

Personal portfolio site for **Hari Vignesh Seenivasan** (M.Sc. Computer Science, University of Bonn).

## Local Preview

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Publish to GitHub Pages

1. Create a public repository named **`irah02.github.io`** under `github.com/irah02`.
2. Push this directory as the root of `main`:
   ```bash
   git init -b main
   git add .
   git commit -m "feat: initial portfolio page"
   git remote add origin https://github.com/irah02/irah02.github.io.git
   git push -u origin main
   ```
3. In **Settings → Pages**, verify source is **Deploy from a branch (`main` / `/root`)**. Your site will be live at `https://irah02.github.io`.
