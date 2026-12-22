# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Machine Learning Engineer based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

Quiet and monochrome, with one pane of ribbed glass over the opening screen. It bends the portrait and the name as it moves, and splits light at its edges. Glass panels over the project screenshots carry the idea down the page.

- Phones first, with a wider layout from 800px and a thumb-reach dock
- Real screenshots of the live projects (`assets/img/work/`, a tall and a wide crop of each)
- Light and dark, English and Japanese
- AI chat assistant powered by OpenRouter
- Without WebGL the plain photo and text show instead

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
- `assets/js/glass.js`: the glass pane, a small WebGL lens over a texture painted from the page
- `assets/js/photo.js`: the portrait inlined, so the glass also works when the page is opened from disk
- `assets/js/i18n.js`: all English and Japanese text
- `assets/css/style.css`: colours and type are set at the top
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
