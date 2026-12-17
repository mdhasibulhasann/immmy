# Immmy Birthday Scrapbook

A mobile-first birthday microsite with a burgundy paper texture, ivory envelope, champagne-gold accents, scroll-reveal scrapbook photos, a personal letter, candle interaction and optional looping background music.

## Add your photos

Put your own images in `public/images/` using these exact names:

- `cover.jpg` — optional hero photo (reserved)
- `photo-01.jpg` — first large Polaroid
- `photo-02.jpg` — second Polaroid
- `photo-03.jpg` — third Polaroid
- `photo-04.jpg` — small photo in the letter
- `photo-05.jpg` — optional extra memory (reserved)
- `photo-06.jpg` — optional final memory (reserved)

Use JPG, JPEG, or WebP. If you use another extension, update the matching `src` in `index.html`.

## Add music

Put the MP3 at `public/audio/birthday-music.mp3`. The page attempts autoplay, but mobile browsers often block audio until a user gesture. If blocked, tapping the envelope or the music button starts playback. The music button remains available to pause/resume.

## Run locally

Open `index.html` in a browser, or use VS Code Live Server.

## Deploy

This is a static site and can be deployed directly to Vercel, Netlify, or GitHub Pages. For Vercel, import the project folder/repository and use the default static settings (no build command; output directory `.`).

## Notes

- The birthday letter is an editable starter message. Change its paragraphs in `index.html`.
- The paper texture is generated with CSS/SVG noise, so no external texture image is required.
- The sticker folder is reserved if you later want to replace the emoji/CSS decorations with transparent PNG sticker artwork.
