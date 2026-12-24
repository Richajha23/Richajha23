# How this profile works

Your profile page shows the README of the repository named exactly like your username:
`github.com/Richajha23/Richajha23`. This folder (`Desktop/Richajha23`) is the only copy.

## What is in here
- `README.md`: the layout and the links. Every picture in it is a file in `assets/`.
- `generate.mjs`: draws all the pictures in `assets/` (banner, cards, contribution world, statistics).
- `scripts/github-data.mjs`: fetches your real numbers from GitHub and saves them in `data/github.json`.
- `assets/workstation.webp` and `assets/sprites/`: animations and pictures rendered from the 3D avatar scene.
- `assets/bg/`: the interface background, cut into crops (banner, wide, card, strip). `generate.mjs` places the crop that fits inside each graphic.
- `web/` (only on your Mac, not uploaded): the 3D scene and the tool that renders those files.
  To render them again: in `web/`, run `npx vite --host 127.0.0.1 --port 5220 --strictPort`, then in a second
  terminal `node tools/readme/render.mjs`, then `node generate.mjs` in this folder.

## It updates itself
The workflow **Update contribution world and statistics** runs every day at 11:00 India time
(and whenever `generate.mjs` or `scripts/` change). It fetches the numbers, redraws the pictures
and saves `data/github.json` and `assets/*.svg`.
To run it by hand: the repository's **Actions** tab, choose the workflow, then **Run workflow**.
If GitHub asks first, click **I understand my workflows, enable them**.

## Redraw on your Mac
    node generate.mjs

Needs Node 18 or newer. It uses the numbers already saved in `data/github.json`.
To fetch fresh numbers first: `GH_TOKEN=$(gh auth token) node scripts/github-data.mjs`.

## Change things
- Skills, projects, experience, achievements: the DATA parts of `generate.mjs`, then run it.
- Colours: the `C` part at the top of `generate.mjs`.
- Links and the order of sections: `README.md`.
- Banner portrait: `assets/photo.jpg`, my real profile picture.
- Walking avatar on the contribution world: `assets/sprites/avatar-walk.png`, a strip of equal frames side by side,
  facing right, on a transparent background, with `assets/sprites/avatar.json` next to it:
  `{ "walk": { "frames": 8, "w": 128, "h": 256 } }` (optional `"fps"`, 12 if left out).
  Without these files a simple drawn figure walks instead.
- Resume: every resume button opens `https://richa-jha.vercel.app/resume/Richa_Kumari_Resume.pdf`.
  It shows your phone number and email, so anyone with the link can read them.

## You can delete this file
`SETUP.md` is only for you.
