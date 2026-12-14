# Node.js Server Lab

Install dependencies and start the server:

```sh
npm install
npm start
```

Set the listening port in a local `.env` file. Start from `.env.example`.

## Deploy the live Node.js server

The repository root contains a Render Blueprint configured for this project.
In Render, create a Blueprint from this repository's `main` branch and deploy
the `web-programming-202537244-node-server` service. The public route links on
the lab page use:

`https://web-programming-202537244-node-server.onrender.com`

The service uses Render's `PORT` setting and listens on `0.0.0.0`. Free
services can sleep when idle, so the first request after inactivity may take a
little time to respond.

| Method | Path | Response |
| --- | --- | --- |
| GET | `/` | `Welcome` |
| GET | `/time` | Current time as JSON |
| GET | `/data` | Contents of `data.json` |
| GET | `/portfolio/` | Personal portfolio served by Node.js |
| GET | `/api/portfolio` | Portfolio details and project data as JSON |
| Other | Any other path | `404 Not Found` |

Open `http://localhost:3000/portfolio/#nodejs` while the server is running to
see the React portfolio load its profile and project details from the Node.js
API. The portfolio files are in the `portfolio` folder. GitHub Pages serves
the saved portfolio preview but cannot run its backend; use the local Node.js
server for live API data.

## Student Grade Calculator

Run the CLI calculator from this folder:

```sh
node grades.js
```

It reads one or more students from `students.json`, prints their averages and letter
grades, and writes the results to `grades.json`. Grades are A+ for 95+, A for
90+, B for 80+, C for 70+, D for 60+, and F below 60. Open
`student-grade-calculator.html` in a browser for the live calculator; it reads
the same student data file. Use **Add student** to enter another name and
three scores in the browser; edit `students.json` to add a student to the CLI
input.
