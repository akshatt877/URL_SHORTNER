# URL Shortner
A Node.js + Express URL shortener with JWT-based authentication and role-based access.

## Features
- Create short links and redirect using `/:shortID`
- Track visit history and analytics per short URL
- User signup/login with cookie-based auth tokens
- Role-based authorization for `Normal` and `Admin` users
- Admin APIs for listing users/URLs, role updates, and delete actions
- EJS-based pages for home, login, signup, and admin dashboard

## Tech Stack
Node.js, Express, MongoDB (Mongoose), EJS, JWT, cookie-parser, nanoid

## Run Locally
1. Install dependencies: `npm install`
2. Start MongoDB on `mongodb://localhost:27017/short-url`
3. Run app in dev mode: `npm run dev`
4. Open `http://localhost:8000`

## Main Routes
- `POST /url` create short URL (Normal user)
- `GET /url/analytics/:shortID` get click analytics
- `GET /admin/*` admin operations and dashboard
- `GET /:shortID` redirect to original URL
