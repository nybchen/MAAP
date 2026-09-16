# MAAP project page

Static research project website for **MAAP: Multi-Agent Active Perception for Collaborative Manipulation**.

Planned URL: **https://nybchen.github.io/MAAP/**

## Preview

From this directory:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/. No package installation or build is required.

## GitHub Pages

Push the site files to the `nybchen/MAAP` repository. In **Settings → Pages**, select **Deploy from a branch**, choose the branch containing this page, and select **/ (root)**. All local assets use relative paths, so they work under `/MAAP/` and in a local preview. `.nojekyll` enables plain static publishing.

This page has not been deployed by this task.

## Content

- `index.html`: title, authors, abstract, method, demos, results and citation.
- `style.css`, `script.js`: responsive styles, citation copying and video playback.
- `assets/figures/`: Figure 1, Figure 2 and real-robot role timeline from the final paper; WebP display images and full-resolution PDFs.
- `assets/videos/`: the supplied real-robot rollout and four simulation demonstrations, with poster frames. MP4 files are prepared for progressive playback. The real-robot video is resized to 1920 px wide and compressed; simulation streams are preserved.
- `assets/papers/`: final paper and supplementary PDFs, from the desktop arXiv submission package.

Original demo files in the repository root remain untouched and are ignored by Git to avoid publishing duplicate video copies. No development/training code was moved from `MAAP-dev`.

## After arXiv publication

Update the Paper button to the actual arXiv URL if desired and add the assigned identifier to the BibTeX entry. No identifier or conference acceptance is assumed. Add a Code button once a public code release is ready. If the hosting URL changes, update the canonical URL, Open Graph URL and BibTeX URL in `index.html`.

## Scientific scope

The videos illustrate the tasks; the page does not assign an unverified controller label to the simulation demonstration files. Simulation statistics are transcribed from the final paper (100 evaluation episodes per configuration, one training run). The real-robot comparison changes both perception and controller. RAIL's additional gain is concentrated on Microwave.

Layout inspiration: https://gr3en-relight.github.io/. Page implementation is original; figures and videos are supplied project assets.
