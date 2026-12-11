# Node.js Portfolio

This React portfolio is served by the Week 14.2 Node.js server. The Node.js
page fetches profile and project data from `/api/portfolio`.

From the `week14_2` folder, run:

```sh
npm install
npm start
```

Then open [http://localhost:3000/portfolio/#nodejs](http://localhost:3000/portfolio/#nodejs).
The page uses the Node.js API locally and falls back to the saved
`portfolio-data.json` preview when hosted on GitHub Pages, which cannot run the
backend.
