# hamzahassanain.github.io

Personal site of Hamza Hassanain: Software Engineer at Repovive (YC F'26), AWS Certified Solutions Architect - Associate, 3x ICPC ACPC Finalist.

Live at https://hamzahassanain.github.io/

## Structure

Plain HTML, CSS, and JS with no build step so GitHub Pages serves it directly.

```text
index.html             page content (work, open source, projects, CP, writing, background)
assets/css/style.css   light/dark tokens, layout, and print styles
assets/js/main.js      theme toggle, live GitHub star counts, Codeforces ratings, dev.to posts
```

If any live API request fails, the page renders the static fallback values baked into `index.html`.

## Local preview

```bash
python3 -m http.server 8000
```
