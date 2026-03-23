# Social Media Autopilot — MVP

A simple AI-powered social media web application for content upload, caption generation, and workflow management.

## Features

- **Login** — Pre-filled demo credentials (click Sign In to enter)
- **Dashboard** — Stats and recent posts
- **Content** — Full content list with edit
- **Upload** — Image/video upload with preview, AI caption generation, scheduling
- **Schedule** — View scheduled posts

## Tech Stack

- HTML / CSS / JavaScript (vanilla)
- Demo data in memory (no API or database)
- Mock AI captions (ready for OpenAI integration)

## Run Locally

Open `index.html` in a browser, or use a simple static server:

```bash
npx serve .
# or
python3 -m http.server 8000
```

Then visit `http://localhost:3000` (or `http://localhost:8000`).

## Login

- Email: `demo@example.com` (pre-filled)
- Password: `demo123` (pre-filled)
- Click **Sign In** to enter

## Next Steps

- Add OpenAI API for real caption generation
- Add backend + database for persistence
- Integrate Meta/Instagram publishing APIs
