# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Senior Data Scientist based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

One room, one day. A single plaster wall sits behind the whole page, and scrolling moves the sun across it: sunrise on the cover, noon on the latest job, dusk on the first, night by the time you reach the contact details.

The words on the wall are real glass, modelled and lit in Blender with physically based light, shadow and dispersion. Each one is a result, and the sentence below finishes it: **70%** *of identity fraud caught, up from 23%*.

The design rules (light, glass, type, grid, space, motion) are written at the top of `assets/css/style.css`. New sections should follow them.

- Phones first, with their own portrait renders, and a wider layout from 900px
- Text over the picture always sits on frosted glass or in shade, checked against the real pixels
- Respects reduced motion, reduced transparency and data saver, and reads without JavaScript
- English and Japanese
- AI chat assistant powered by OpenRouter

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
- `assets/js/day.js`: plays the rendered frames in `assets/img/day/` as you scroll (`l` for wide screens, `p` for tall ones)
- `tools/day.py` and `tools/day.json`: the Blender scene and the settings that render them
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
