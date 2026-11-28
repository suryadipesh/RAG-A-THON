# RAG-A-THON
CareerPilot

CareerPilot is a career preparation app with a personalized skill roadmap, interview practice, job matching, and application tracking. The interface is made with HTML, CSS, and JavaScript. A Node.js/Express backend connects the app to Google Gemini for roadmap generation and interview coaching.

## Team members

- Suryasarthi Sahoo — USN: 2392608116 — [GitHub profile](https://github.com/suryadipesh)
- Avinash Kumar — USN: 2392608010 — [GitHub profile](https://github.com/avinashgupta5729-prog)
- Suman Shekhar — USN: 2392608113 — [GitHub profile](https://github.com/shekharsuman4818-cpu)
- Aaravdeep Singh Dhillon — USN: 2392608062 — [GitHub profile](https://github.com/aaravdeep2008-hue)
- Isha Bar — USN: 2392608092 - [GitHub profile](https://github.com/ishabar27-ship-it)
- Raj Nandani — USN: 2392608009 - [GitHub profile](https://github.com/RajNandani122)
## Live site

[Open CareerPilot on GitHub Pages](https://suryadipesh.github.io/RAG-A-THON/)

The site is hosted on GitHub Pages. AI features also require the online Node.js API server and your Gemini API key configured on that server; GitHub Pages only serves the website files. Keep API keys out of the public website and GitHub repository.

## Features

- Personalized learning roadmaps
- Roadmap progress tracking
- Mock interview questions and answer feedback
- Job opportunity matching and saved roles
- Application tracking
- Light and dark themes

## Project files

- `index.html` — app pages and layout
- `style.css` — visual styles and themes
- `script.js` — browser interactions and API requests
- `server.js` — Express API and Gemini integration
- `.env` — optional local secrets file; create your own and keep it private

## API endpoints

- `POST /api/roadmap` — generates a learning roadmap
- `POST /api/evaluate` — evaluates an interview answer
- `POST /api/question` — generates an interview question

Interview practice also includes a manual question bank for use when AI question generation is unavailable.

## Privacy notes

Profile details, roadmap progress, and interview answers are stored in the current browser's local storage. The app sends information needed for roadmap generation or interview coaching to the configured API server and Gemini. This prototype does not include user accounts or server-side syncing.

