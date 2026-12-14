# KeyZip No.1 — site code

The built code for the KeyZip No.1 page on Squarespace (Squarespace Build the Future Challenge).
This repository holds only the build output; GitHub Pages serves it so the Squarespace site can load it.

| File | What it is |
| --- | --- |
| `keyzip.js` + `chunk-*.js` | the page's scripts in one ES module, with three.js |
| `keyzip.css`, `keyzip-light.css` | the page's styles; the light theme loads after the base |
| `hello.js` | the "Press any key" loader, kept apart so its fallback works if the rest can't load |
| `desks/` | the three desk scenes for "See it on your desk" |

## Credits and licences

- **three.js** r170, © 2010–2024 three.js authors, MIT licence (notice kept inside the bundle).
- **Lighting**: "Studio Small 09" HDRI from Poly Haven, CC0.
- **Fonts**: Space Grotesk, IBM Plex Mono, Outfit and VT323, SIL Open Font License, via Google Fonts.
- **Desk scenes** in `desks/` were generated with Figma AI for this project.
- Keyboard model, textures, sounds and interactions are written in code for this project.
