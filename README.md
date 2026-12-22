# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Machine Learning Engineer based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

Quiet and monochrome, with frosted glass only where something sits on top of a picture: the name over the portrait, captions over the project screenshots, the menu and the chat.

- Phones first, with a wider layout from 800px and a thumb-reach dock
- Real screenshots of the live projects (`assets/img/work/`, a tall and a wide crop of each)
- Light and dark, English and Japanese
- AI chat assistant powered by OpenRouter

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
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
