# U Drishti (MVP)

A mobile-first learning site for Class 9 and Class 10 students: course catalogue, lessons with notes, chapter tests and progress saved on the device.

Static site. No build step, no server, no database, no paid service. All copy is in English.

## What is inside

- `index.html` the only page. Routing is hash based (`#/courses`, `#/lesson/...`).
- `assets/style.css` all styling, mobile-first, with a desktop layout.
- `assets/app.js` router, views, quiz scoring, progress in `localStorage`.
- `assets/data/core.js` brand text and the course list shell.
- `assets/data/c9-maths.js`, `c9-science.js`, `c10-maths.js`, `c10-science.js` one file per course.

## Starter content

4 courses, 12 chapters, 24 lessons, 12 chapter tests (48 questions). All notes and questions were written for this project. No third party videos, question banks or coaching material is used.

## Add or edit a course

Add a file under `assets/data/` that calls `UD.courses.push({...})` and include it in `index.html` next to the other data files. Copy the shape of an existing course.

A lesson is `{ id, title, minutes, video, notes }`. `video` is `null` for now, or `{ type: 'youtube', id: '...' }` or `{ type: 'mp4', src: '...' }` to play one. Only use video you own or that is licensed for reuse.

## Hosting

GitHub Pages from this repo, branch `main`, root folder. Free for public repositories.

## Demo limits

- Sign-in is demo only: it stores a name in the browser. No accounts, no server.
- Progress is per device, in `localStorage`. Clearing browser data clears it.
- `noindex` is set in `index.html` while this is a preview. Remove that line at launch.
