# URL Shortner
A Node.js + Express URL shortener with authentication and role-based access.

## Features
- JWT login/signup with cookie-based sessions
- Role-based permissions for `Normal` and `Admin` users
- Create short URLs and redirect via `GET /:shortID`
- Track visit history and per-link analytics
- Admin endpoints to list users/URLs, update roles, and delete records

## Tech Stack
Node.js, Express, MongoDB (Mongoose), EJS, JSON Web Token, cookie-parser

## Run Locally
1. Install dependencies: `npm install`
2. Start MongoDB: `mongodb://localhost:27017/short-url`
3. Start server: `npm run dev`
4. Open: `http://localhost:8000`
5. Use `/user/signup` or `/user/login` to begin
