# Zhiyuan Daniel Yang — Personal Site

A personal website in plain HTML, CSS and JavaScript, with no build step.

The page opens as a short film in a 4:3 frame: a monologue of eight sentences. Seven are
said to one empty chair by a window, with the city outside cutting in for a second between them, from a
crowded street down to an empty parking deck. At the
end the camera goes into a laptop screen, and the screen is a small desktop that holds the
work (`#work`), the path (`#path`), the film's words (`#about`), contact details
(`#contact`) and a photo album of a winter road trip (`#trip`). Any of those addresses
opens the desktop directly and skips the film.

- `index.html`: the frame, the desktop and its files.
- `film.css`, `film.js`: the film (the sentences, the cuts, timing, the push into the screen).
- `desk.css`, `desk.js`: the desktop and its window.
- `data.js`: all projects, roles and links. Edit this file to change the content.
- `clips/`: the footage (from Pexels, graded and cut to 4:3) and its poster frames.
- `assets/`: project images, the Wi-Fi report and `og.jpg`.
- `assets/arch/`: one system architecture drawing per project, as SVG. They are written by
  `python3 tools/specs.py`: `tools/specs.py` lists the lanes, boxes and arrows of each drawing,
  `tools/arch.py` lays them out. Each drawing is listed under its project's `arch` in `data.js`.
  The projects with a demo also have a short whiteboard drawing, `<slug>-overview.svg`, written by
  `python3 tools/boards.py` (`tools/board.py` draws, `tools/boards.py` places the boxes by hand).
- `trip/`: the road trip photos, each in a small and a large size, with their metadata
  removed. Their order, captions and the map's route are in `data.js` under `trip`.

## GitHub Pages

This repository is published automatically from the `main` branch at
`https://ddaniel-code.github.io/`.

## Local preview

Serve this folder with any static HTTP server, for example `python3 -m http.server`.
