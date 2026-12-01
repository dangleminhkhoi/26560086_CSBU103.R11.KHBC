# Homework 1: Random Quote Generator

A small standalone React app that fetches a random quote from DummyJSON.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The page loads one quote on startup; use **New Quote** to fetch another. The quote card keeps a stable minimum height while the request is in progress.

## API

`https://dummyjson.com/quotes/random` returns an object with `quote` and `author` fields.
