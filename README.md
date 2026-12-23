# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Senior Data Scientist based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

The page says one thing first: I build models that catch fraud. Then every job proves its claim with a scene rendered in Blender.

- **Cover:** a storm of identity cards
- **Rakuten:** one hundred cards. As you scroll, the caught ones go from 23 to 70, so the picture is the result at true scale
- **Quest Global:** a silicon wafer turning in the light
- **SOHGA:** a license plate, read as the traffic streaks past

The design rules (colour, type, proof, grid, space, glass) are written at the top of `assets/css/style.css`. New sections should follow them.

- Phones first, with their own renders, and a wider layout from 900px
- Renders are shown at the screen's own resolution, never stretched past it
- Respects reduced motion and data saver, and reads without JavaScript
- English and Japanese
- AI chat assistant powered by OpenRouter

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
- `assets/js/show.js`: plays the rendered frames in `assets/img/show/` (`l` for wide screens, `p` for phones)
- `tools/show.py`: the Blender scenes. Usage is on its first line
- `assets/img/portrait.jpg`: replace this one file to change the portrait. Square, 1600px or larger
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
