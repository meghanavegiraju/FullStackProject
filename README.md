# Full Stack Auth Website

A simple full-stack website with user signup, login, protected routes, and SQLite database storage.

## Features

- Real user authentication with signup and login
- Password hashing using `bcrypt`
- JWT session cookies
- SQLite database for user storage
- Backend API with Express
- Static frontend served from `public/`

## Setup

1. Copy `.env.example` to `.env` and set values:
   ```powershell
   cp .env.example .env
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the app locally:
   ```powershell
   npm start
   ```
4. Open `http://localhost:4000`

## Deployment

### Deployment on Render

1. Create a new Web Service on Render.
2. Connect your repository.
3. Set the build command to:
   ```bash
   npm install
   ```
4. Set the start command to:
   ```bash
   npm start
   ```
5. Add environment variables:
   - `JWT_SECRET`
   - `PORT` (optional)

### Deployment on Railway

1. Create a new project on Railway.
2. Connect this repository.
3. Set the Start Command to:
   ```bash
   npm start
   ```
4. Add environment variables and deploy.

## Files

- `server.js` - Express server and auth routes
- `db.js` - SQLite data access layer
- `public/` - static frontend HTML, CSS, and JS
- `.env.example` - sample environment variables

## Notes

- `database.sqlite` is created automatically on first run.
- Keep `JWT_SECRET` secure in production.
