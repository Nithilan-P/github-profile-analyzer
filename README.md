# GitScope

**A thoughtful snapshot of the work behind any public GitHub profile.**

GitScope turns a GitHub username into a clear view of profile details, repository activity, languages, and a transparent developer score. It runs entirely in the browser and uses GitHub's public REST API directly.

> **Screenshot placeholder:** Add an up-to-date dashboard screenshot here.
>
> **Live demo:** [Add your deployed URL](#live-demo)

## Features

- Search public GitHub profiles by username or profile URL, with quick-start example accounts.
- Review profile details, followers, following, repositories, account age, stars, and forks.
- Compare two profiles side by side, with the winner highlighted for each metric.
- Explore repository language distribution in a donut chart and browse the six most-starred original repositories.
- See a weighted developer score with an explanation of its component metrics.
- Use the responsive dark interface with loading skeletons, retryable error states, and empty states.
- Cache successful profile and repository responses in the browser for 10 minutes.

## Tech stack

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=20232A)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Recharts](https://img.shields.io/badge/Recharts-3-8884D8)](https://recharts.org/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animations-0055FF?logo=framer&logoColor=white)](https://motion.dev/)
[![Lucide](https://img.shields.io/badge/Icons-Lucide-F56565?logo=lucide&logoColor=white)](https://lucide.dev/)

## Getting started

### Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

### Install and run

```bash
# Clone the repository
git clone https://github.com/Nithilan-P/github-profile-analyzer.git
cd github-profile-analyzer

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Open the local URL printed by Vite to use the app.

### Available scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run Oxlint
```

### Deployment

The project is a static Vite app and can be deployed to Vercel by importing the repository. Use `npm run build` as the build command and `dist` as the output directory. No custom `vercel.json` is needed for the current app.

## Project structure

```text
public/
  favicon.svg
src/
  components/
    ComparisonTable.jsx  # Side-by-side metric comparison
    ErrorState.jsx       # Friendly API errors and retry action
    LanguageChart.jsx    # Repository language donut chart
    ProfileCard.jsx      # GitHub profile details
    RepoCard.jsx         # Individual repository summary
    ScoreCard.jsx        # Score ring and weighted breakdown
    SearchBar.jsx        # Username search form
    Skeletons.jsx        # Loading placeholders
    StatsRow.jsx         # Profile and repository statistics
  hooks/
    useGitHub.js         # GitHub REST API requests and local cache
  utils/
    format.js            # Number, date, and account-age formatting
    github.js            # Username and profile-URL normalization
    score.js             # Developer score calculation
  App.jsx                # App layout and single/compare modes
  index.css              # Tailwind import and global styles
  main.jsx               # React entry point
index.html               # Page metadata and Inter font
vite.config.js           # Vite, React, and Tailwind plugins
```

## How the score works

Each metric is normalized to a score from 0 to 100, multiplied by its weight, and added to produce a rounded overall score from 0 to 100. Repository-based metrics exclude forks unless noted.

| Metric | Weight | Normalization |
| --- | ---: | --- |
| Stars on original repositories | 30% | Log-scaled, capped at 10,000 stars |
| Followers | 20% | Log-scaled, capped at 10,000 followers |
| Public repositories | 15% | Linear, capped at 50 repositories |
| Account age | 10% | Linear, capped at 10 years |
| Original repositories updated in the last 90 days | 15% | Linear, capped at 10 repositories |
| Distinct languages across original repositories | 10% | Linear, capped at 8 languages |

The displayed tier is **Beginner** (0–24), **Rising** (25–49), **Pro** (50–74), or **Elite** (75–100). The score is an illustrative summary of public activity, not a measure of engineering ability.

## Data and rate limits

GitScope makes unauthenticated requests to the public GitHub REST API from the browser. No backend or GitHub token is required. GitHub may rate-limit unauthenticated requests; when that happens, the app displays a retryable message. Successful responses are cached in `localStorage` for 10 minutes.

<a id="live-demo"></a>
