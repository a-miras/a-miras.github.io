# Angel Miras website

My personal website. It's built with [Astro](https://astro.build) and hosted on GitHub Pages.

## How to update it

You can do all of this on github.com. Open the file, click the pencil, make the change, then click **Commit changes**. The site updates by itself in a few minutes. If something is wrong, GitHub shows a red X, the live site stays as it was, and the error names the file to fix.

| To change | Edit |
| --- | --- |
| Intro, about me, links, emails | `src/site.ts` |
| A job | its file in `src/content/jobs` |
| A project | its file in `src/content/projects` |
| Kalshi progress | change `done: false` to `done: true` in `src/content/projects/kalshi-trading-bot.md` (the widget updates too) |
| Resume | upload a new PDF named exactly `Angel_Miras_Resume.pdf` to `public` |

Before you upload a resume, take out your phone number, ACT score and GPA. Anyone can download it.

### Add a job

Add a file such as `src/content/jobs/new-job.md`:

```md
---
title: Software Intern
org: Company
order: 1
start: Jun 2027
end: Aug 2027
---

One or two sentences about what you did.
```

Leave out `end` if you still work there. `order` sets the position, and 1 is first.

### Add a project

Add a file such as `src/content/projects/new-project.md`. The file name becomes the web address. It shows up on the home page and gets its own page.

```md
---
title: New project
order: 4
summary:
  - One paragraph for the home page.
tech: Python, React
links:
  - label: See the code
    url: https://github.com/a-miras/new-project
image: ../../assets/new-project.png
imageAlt: What the picture shows.
---

The longer story for the project's own page.
```

`links`, `image` and `imageAlt` are optional. Put pictures in `src/assets`. For a tall phone screenshot, add `imageShape: phone`.

## Run it on your computer

Install [Node](https://nodejs.org) (the version in `.nvmrc`), then:

```
npm ci
npm run dev
```

`npm run build` checks everything, and `npm test` runs the tests (the first time, run `npx playwright install chromium`).

## Upgrades

Dependabot opens a pull request once a month with updates. If it has a green check, merge it. For a new major version of Astro, run `npx @astrojs/upgrade`. Don't run `npm audit fix --force`, because it can swap Astro for an old version.
