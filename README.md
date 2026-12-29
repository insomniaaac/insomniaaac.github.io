# Qi Xu · Research portfolio

This static site is built for the root of insomniaaac.github.io. Edit the introduction in `src/home.html`, the research groups and timeline in `src/profile.html`, and publication details in `src/papers.html`. The paper index is generated from the publication details. The CV and original project links retain their public paths.

The window illustration uses `src/ink.mjs`, `src/daylight.mjs` and `src/day.js`. The 3D viewer lives in `src/cat.js`, and the closing scene in `src/nightlife.js`. For interactive papers, see `src/museum.js` for navigation, `src/labs.js` and `src/studio.js` for the experiments, and `src/field.js` for the accompanying drawings. The final layout rules live in `src/folio.css`.

## Write an article

Create `posts/my-first-note.md` with a lowercase, hyphenated filename. Use this template, including the opening and closing lines of three dashes.

~~~~markdown
---
title: "A question worth testing"
date: 2026-12-28
summary: "One sentence describing the experiment."
draft: true
---

## The setup

Write ordinary Markdown here. Use tables, lists, links and code blocks.
Put media in assets/ and use root paths such as ![Example](/assets/teasers/siu3r.png).

```demo
siu3r
```

## What to look for

Explain the controls, source, assumptions and limitations.
~~~~

Set `draft: false` to include the article at `/blog/my-first-note/`. The index sorts by ISO date. The latest three articles appear on the homepage. Dates do not schedule publication. Run `npm run build` after each change. The example article [Counting moments](posts/counting-moments.md) is linked from the OMTG paper. Update that link if you change its slug.

Use one ID per demo block. `meeting` and `siu3r` show two SIU3R scenes. Other IDs are `omtg`, `3drae`, `videozero`, `watch`, `hici`, `supir`, `rgbtir` and `emoflow`. Multiple blocks work independently. Unknown IDs fail the build. Raw HTML is disabled. Register new interactive figures in `build.mjs` and add their behavior in `src/labs.js` or `src/illustrations.js`.

## Build locally

Use Node 22 or newer and Python 3 for the optional preview server.

```sh
npm ci
npm run build
npm run preview
```

Open [the local site](http://127.0.0.1:4174/). Edit `cv/main.tex` and run `bash compile.sh` inside `cv/` with XeLaTeX, Avenir Next and Charter. Inspect the two pages, then copy `cv/main.pdf` to `assets/qixu-cv.pdf` and rebuild.

## Prepare GitHub Pages

The built-in Pages publisher serves prebuilt files from the root of `main`. The Jekyll exclusions in `_config.yml` keep authoring files out of the website. The repository itself is public, so keep private drafts elsewhere.

Run `npm run build:pages` after edits, then review and commit the generated HTML, JavaScript, CSS and fonts together with the source changes. This command refreshes the generated files without deleting unrelated paths. If you remove a post, rename its slug or mark an existing post as a draft, also remove its old generated `blog/<slug>/` directory before committing. Local builds do not deploy.

## Figure provenance

* [SIU3R](https://insomniaaac.github.io/siu3r/) supplies [meeting room RGB](https://insomniaaac.github.io/siu3r/group_meeting_results/videos/rgb.mp4), [semantic](https://insomniaaac.github.io/siu3r/group_meeting_results/videos/sem.mp4), [instance](https://insomniaaac.github.io/siu3r/group_meeting_results/videos/ins.mp4) and the corresponding [living room](https://insomniaaac.github.io/siu3r/living_room_results/videos/rgb.mp4) triplet and input photos. Each triplet is sampled at four frames per second for six seconds, with matched crops. The playhead follows a recorded path.
* The [OMTG paper](https://arxiv.org/abs/2606.06294) supplies Figure 2 intervals for the interactive timeline. The scenes are original illustrations, with local calculations labeled separately from reported results. The JEWAM and MoGeFi illustrations use the comparisons cited in their respective demos. The cat and notebook scenes are fictional.
* The blog example for [OMTG](https://insomniaaac.github.io/OMTG/) uses the [qualitative figure](https://insomniaaac.github.io/OMTG/static/fig/qualitative.png). The first and last filmstrips come from that image. The bars in `src/labs.js` are approximate pixel locations on a 434-unit axis, unsuitable for recovering seconds or computing metrics.
* [3DRAE](https://wswdx.github.io/3DRAE/) uses [the first published comparison](https://wswdx.github.io/3DRAE/src/compare_p1.mp4). The generated view and baseline panels share 24 sampling positions. The input is static. The 3D scene panel is also a recorded visualization. Both projects use six-by-four WebP sheets to keep seeks deterministic.
* The other six controls are constructed illustrations informed by [VideoZeroBench](https://arxiv.org/abs/2604.01569), [Watch, Remember, Reason](https://arxiv.org/abs/2606.07433), [HiCI](https://arxiv.org/abs/2603.20843), [SupIR-GS](https://eccv.ecva.net/virtual/2026/poster/5680), [dual opacity](https://eccv.ecva.net/virtual/2026/poster/5920) and [E-MoFlow](https://arxiv.org/abs/2510.12753). They illustrate principles only. No viewer runs model inference or estimates a benchmark score.

The hero cat and counting experiment are original conceptual illustrations. DM Sans and Source Serif 4 are bundled with their respective Open Font License texts in `assets/`. Project media remains credited to the original authors.
