# BotFilter React Challenge

Frontend application built with React that consumes an external API to list open positions and submit job applications using candidate data and a GitHub repository URL.

## Stack

- Vite + React + TypeScript
- Fetch API
- Plain CSS
- Context API

## Features

- List open positions with search
- Display candidate data
- Submit application with client-side validation
- Descriptive error handling

## Setup

Create a `.env.local` file in the root with:

VITE_BASE_URL=https://botfilter-h5ddh6dye8exb7ha.centralus-01.azurewebsites.net

Create a `config.json` file in the `public/` folder with:
```json
{ "email": "your@email.com" }
```

Then run:
```bash
npm install
npm run dev
```