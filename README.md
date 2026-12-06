# adel-ozturk.github.io

Personal portfolio of Adel Öztürk, B.Sc. Computer Engineering student at RWTH Aachen University.

Live: https://adel-ozturk.github.io

## Stack

Plain HTML, CSS, and JavaScript with no build step, deployed via GitHub Pages.

- `index.html`: page skeleton and static fallback content
- `data/portfolio.js`: all profile, project, and skill content in one place
- `js/main.js`: renders the content from `data/portfolio.js` into the page
- `css/styles.css`: layout, typography (IBM Plex), and light/dark themes

## Run locally

```sh
python -m http.server 8080
```

Then open http://localhost:8080.

## License

Code is released under the [MIT License](LICENSE). Personal text content is not covered by the license.
