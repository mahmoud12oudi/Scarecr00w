# Scarecr00w — Fullstack (Client + Server)

Prepared for GitHub repo: mahmoud12oudi/Scarecr00w

## Contents
- client/ — Vite React frontend
- server/ — Express proxy (uses RIOT_API_KEY from environment)
- render.yaml — optional Render deployment config
- .env.example — example env file (do NOT commit real key)
- README_FINAL.md — deployment instructions

## Local run
1. Install server deps:
   cd server
   npm install

2. Install client deps:
   cd ../client
   npm install

3. Build client:
   npm run build

4. Start server (set RIOT_API_KEY in env first):
   # mac / linux
   export RIOT_API_KEY='RGAPI-...'
   node ../server/server-proxy.js

   # windows (PowerShell)
   $env:RIOT_API_KEY='RGAPI-...'
   node ..\server\server-proxy.js

Open http://localhost:5173

## Push to GitHub
git init
git add .
git commit -m "Initial commit - Scarecr00w fullstack"
git branch -M main
git remote add origin https://github.com/mahmoud12oudi/Scarecr00w.git
git push -u origin main

## Deploy on Render
- Create new Web Service, connect GitHub repo
- Ensure Render reads render.yaml (or configure manually)
- Add env var RIOT_API_KEY in Render dashboard
- Deploy

Notes:
- Riot API is primarily for game data; for esports schedules consider PandaScore.
- Never commit RIOT_API_KEY to GitHub.
