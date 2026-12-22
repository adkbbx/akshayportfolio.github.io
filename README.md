# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Machine Learning Engineer based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

藍, read "ai", is Japanese for indigo. The page is one length of cloth, dyed a shade deeper at every section.

- **Dye background**: a WebGL shader paints the cloth, the wicking edges between sections, and dye that follows the pointer
- **One point cloud**: 20,000 points (9,000 on phones) form the portrait, then each project, then any word you type in the skills section
- Light and dark cloth, English and Japanese
- AI chat assistant powered by OpenRouter
- Falls back to flat section colours without WebGL, and holds still when reduced motion is on

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
- `assets/js/dye.js`: background, point cloud and project shapes
- `assets/js/portrait.js`: the portrait cutout the points are sampled from
- `assets/js/i18n.js`: all English and Japanese text
- `assets/css/style.css`: the `--dip-*` colours drive both the CSS and the shader
- Hosted on GitHub Pages
- AI chat via Cloudflare Worker proxy to OpenRouter

## Local Development

```bash
python -m http.server 8080
# visit http://localhost:8080
```

Or just open `index.html` directly in a browser.

## Deployment

Push to `master` — GitHub Pages serves automatically.
