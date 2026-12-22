# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Machine Learning Engineer based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

Built like a film. Two hammered-iron plates cover the screen with a slit for the eyes, and part as you scroll. The work follows, then the experience and skills as film credits, and the plates close again for one last scene.

- Phones first, with a wider layout added at 800px
- Real screenshots of the live projects (`assets/img/work/`, a tall and a wide crop of each)
- Dark and light, English and Japanese
- AI chat assistant powered by OpenRouter
- Without WebGL the plates are skipped and the plain page shows

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
- `assets/js/iron.js`: WebGL plates; dents and lettering are baked once into a normal map, then only lit per frame
- `assets/js/i18n.js`: all English and Japanese text
- `assets/css/style.css`: colours and type are set at the top
- Type: Grenze Gotisch, Grenze, League Gothic, Shippori Mincho B1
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
