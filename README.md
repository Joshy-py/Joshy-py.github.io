# Personal Website

My silly personal website, live at **[joshy-py.github.io](https://joshy-py.github.io/)**.

It's a single-page portfolio built with [React](https://react.dev/), [Vite](https://vite.dev/) and [Tailwind CSS](https://tailwindcss.com/). It's still a work in progress.

## Running it locally

You'll need [Node.js](https://nodejs.org/) 22.12 or newer.

```bash
git clone https://github.com/Joshy-py/Joshy-py.github.io.git
cd Joshy-py.github.io
npm install
npm run dev
```

Then open the URL it prints (usually `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with live reload |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site locally |
| `npm run lint` | Runs ESLint |

## What's in here

| Path | What it is |
| --- | --- |
| `src/pages/` | The home page and the not-found page |
| `src/components/` | Page sections, navbar, theme toggle and star background |
| `src/index.css` | Tailwind setup, theme colors and animations |
| `src/projects/` | Project screenshots |
| `public/` | Files served as they are: the tab icon and my resume |
| `.github/workflows/deploy.yml` | Builds and deploys the site |

## Updating the content

- **Projects:** add an entry to the `projects` list in `src/components/ProjectsSection.jsx`. `image` and `repo` are optional, but a project without an `image` needs an `icon`.
- **Skills:** edit the `skillGroups` list in `src/components/SkillsSection.jsx`.
- **Contact links:** edit the `contacts` list in `src/components/ContactSection.jsx`.
- **Resume:** replace `public/Joshua_Akoda_Resume.pdf`, keeping the same file name.

## Deployment

Every push to `main` builds the site and deploys it to GitHub Pages through GitHub Actions. The repo's Pages source (Settings → Pages) has to be set to **GitHub Actions**.
