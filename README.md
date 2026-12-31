# Akshay Dilip Kumar — Personal Portfolio

Personal portfolio website showcasing my work as a Senior Data Scientist based in Tokyo, Japan.

**Live site:** [adkbbx.github.io/akshayportfolio.github.io](https://adkbbx.github.io/akshayportfolio.github.io/)

## The idea

The page says one thing first: I build AI people rely on. Then every job proves its claim with a scene rendered in Blender.

- **Cover:** a fingerprint pressed into the page. The pointer lights and scans it
- **Rakuten:** a crowd of identity cards. Scrolling picks out the fraud, and the pointer is a torch that shows who is genuine
- **Quest Global:** a silicon wafer. The pointer bends its light
- **SOHGA:** a license plate. Point at it and it is read as the traffic streaks past

The design rules (colour, type, proof, grid, space, glass) are written at the top of `assets/css/style.css`. New sections should follow them.

- Phones first, with their own renders, and a wider layout from 900px
- Renders are shown at the screen's own resolution, never stretched past it
- Respects reduced motion and data saver, and reads without JavaScript
- English and Japanese
- Ask my AI: one chat in the page. Offered questions have written answers in `assets/js/i18n.js`; anything else goes to the live model with the facts in `assets/js/chat.js`

## Tech Stack

- Plain HTML, CSS and JavaScript, no build step and no runtime libraries
- `assets/js/show.js`: every scene and what it does under a cursor or fingertip, using the frames in `assets/img/show/` (`l` for wide screens, `p` for phones)
- `tools/show.py`: the Blender scenes. Usage is on its first line
- `tools/print.js`: grows the fingerprint that `assets/js/print.js` holds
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
