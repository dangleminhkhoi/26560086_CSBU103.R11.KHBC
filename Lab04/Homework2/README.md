# Homework 2: GitHub Profile Lookup

A standalone React app for looking up public GitHub profiles by username. It uses the public GitHub Users API and does not require an API key.

## Run locally

```bash
npm install
npm run dev
```

Enter a username and choose **Search**. The result shows the avatar, display name (or login fallback), optional bio, follower count, and public repository count.

The app distinguishes missing users (404) from GitHub rate limits (403 or 429), and shows a spinner while a search is in progress.
