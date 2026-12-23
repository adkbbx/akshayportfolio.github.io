# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Machine Learning Engineer based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

The site is neutral so the work can bring the colour. A magazine cover opens it, with the name behind the portrait. Real jobs come first, a full screen each, with the result set as large as a picture. Side projects follow in colours sampled from their own apps, then how they were built, education, certifications and tools.

The design rules (grid, spacing, type, colour, glass, corners, motion) are written at the top of `assets/css/style.css`. New sections should follow them.

- Phones first, with a wider layout from 900px and a thumb-reach dock
- Real screenshots of the live projects (`assets/img/work/`, plus the Aoandon room without its interface)
- Light and dark, English and Japanese
- AI chat assistant powered by OpenRouter

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
- `assets/js/call.js`: the playable call in Before I Call, using that app's own demo recordings (`assets/audio/`)
- `assets/Akshay-Dilip-Kumar-Resume.pdf`: the downloadable one-page resume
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
