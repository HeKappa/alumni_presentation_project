# alumni_presentation_project

A web interface for a user study: it shows the same alumni profiles as a list, cards, a blog and videos, and records the
order in which each participant opens them.

> **Prototype, March 2024.** Not maintained. This repository holds the software only: no participant data and no study
> results.

## How it works

1. The participant accepts the terms and answers a few background questions.
2. They choose between the four presentations.
3. The server stores the background answers and the order of the choices under a random id.

```
React (Vite)  --REST-->  Express  -->  MongoDB (alumni profiles, participants)
```

**Built with:** React 18, Vite, Tailwind CSS, Express 4, MongoDB (Mongoose).

## Run it

You need Node.js 20.6 or later and a MongoDB database.

```bash
cd backend
npm ci
cp .env.example .env    # set MONGO_URI
npm start
```

```bash
cd frontend/vite-project
npm ci
npm run dev
```

## Known problems

- The evaluation page is a placeholder with sample questions, and the country list has sample values.
- The server accepts any request. It has no login and does not check its input.
- There is no script to load sample alumni profiles.
- `node_modules` is committed: 4,676 of the repository's 4,720 files. They are not my code.
- There are no automated tests.

## What I checked

In December 2026, on Node 24: both parts install, the front end builds and the server starts. I did not test it with a
database.
