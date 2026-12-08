# Ajay — Full-Stack Portfolio

A dark, responsive single-page portfolio backed by an Express REST API and MongoDB. The project list and contact submissions are stored in the database; project administration is protected by a server-side Bearer key.

## Project layout

```text
api/
  index.js                 Vercel serverless entry point
backend/
  app.js                   Express application and middleware
  server.js                Local/Render server entry point
  config/database.js       Cached MongoDB connection
  middleware/              Admin authentication, validation, errors
  models/                  Mongoose Project and Contact models
  routes/                  Project and contact APIs
  seed.js                  Idempotent five-project seed
  mysql/schema.sql         Optional MySQL table schema
public/
  index.html
  css/style.css
  js/app.js
  assets/profile.svg       Original monogram artwork
  assets/Ajay_Esakki_Raja_CV.pdf
```

## Run locally

Requirements: Node.js 20+ and a MongoDB instance (local MongoDB or MongoDB Atlas).

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env`. Set `MONGODB_URI` to your database connection string and replace `ADMIN_API_KEY` with a long, unique random value. Keep `.env` private and out of version control.

3. Seed or refresh the five sample project records:

   ```sh
   npm run seed
   ```

   The seed is safe to run again: it upserts the records by slug and does not delete projects added through the admin panel.

4. Start the website and API:

   ```sh
   npm start
   ```

   Visit `http://localhost:3000`. For automatic server restarts during development, use `npm run dev`. The app serves the frontend and API from one origin, so no separate frontend dev server or CORS setup is needed.

Open the site through `http://localhost:3000` after starting the server; opening `public/index.html` directly can display the static design, but browser security prevents its database API calls from working in `file://` mode.

## API

All endpoints are under `/api`. Project and contact routes require a reachable MongoDB connection.

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| GET | `/api/health` | Public | Health and database connectivity |
| GET | `/api/projects` | Public | List projects ordered for display |
| GET | `/api/projects/admin` | Admin | Validate admin access and list projects |
| POST | `/api/projects` | Admin | Create a project |
| PUT | `/api/projects/:id` | Admin | Update a project |
| DELETE | `/api/projects/:id` | Admin | Delete a project |
| POST | `/api/contact` | Public, rate-limited | Validate and save a contact message |
| GET | `/api/contact` | Admin | Paginated contact submissions (`?page=1&limit=25`) |

Admin requests must include `Authorization: Bearer <ADMIN_API_KEY>`. The footer’s **Project Admin** panel uses that API to sign in and create, edit, or delete projects. The key stays in page memory and is cleared when the panel closes or the user signs out.

## Database and project links

`backend/seed.js` includes the five portfolio projects and their provided descriptions and categories. Exact repository/demo URLs were not included in the project details, so the seed deliberately leaves those fields empty rather than inventing links. Add the real URLs through Project Admin when available. Project thumbnail URLs are optional. The LinkedIn icon currently points to LinkedIn itself; replace it in `public/index.html` with the personal profile URL.

`backend/mysql/schema.sql` is an optional MySQL reference schema. The running application uses MongoDB/Mongoose; the MySQL schema is not an alternate configured runtime.

## Deployment

### Render (single service)

1. Push this folder to a Git repository and create a Render **Web Service** from it. `render.yaml` supplies the Node build/start commands and health-check route.
2. Create a MongoDB Atlas cluster. Allow your Render service to connect (prefer Atlas network access rules appropriate to your deployment), create a database user, and copy the Atlas connection string.
3. In Render environment settings, set:
   - `MONGODB_URI` — Atlas connection string, including the database name.
   - `ADMIN_API_KEY` — a long random secret.
   - `CORS_ORIGIN` — the exact deployed site origin(s), comma-separated if needed. For a single Render service serving its own frontend, leave it blank.
   - `NODE_ENV=production` (set by `render.yaml`).
4. Run `npm run seed` once from a local environment configured with the production `MONGODB_URI`, or run it from Render’s shell. Then open the service URL and confirm `/api/health` returns a connected database status.

### Vercel

1. Import the project into Vercel with the repository root as the project root. `vercel.json` routes the static `public` files and the Express serverless function.
2. Add `MONGODB_URI`, `ADMIN_API_KEY`, and (if you use another browser origin) `CORS_ORIGIN` in the Vercel project’s environment-variable settings for each deployment environment.
3. Deploy, then run `npm run seed` locally with the production MongoDB URI set in your environment. Check the deployed `/api/health` and `/api/projects` endpoints.
4. Keep MongoDB Atlas network access and serverless connection limits in mind. The connection is reused between warm function requests; use Atlas or another MongoDB provider reachable from Vercel.

Never put database credentials, admin keys, or webhook secrets in frontend files or commit them to source control.

## Optional contact notifications

Set `CONTACT_WEBHOOK_URL` to a private HTTPS endpoint (for example, a Google Apps Script web app or your own notification service). After a message has been saved successfully, the API sends the name, email, and message to that endpoint. Webhook delivery is best-effort and does not change the form’s database-backed success response. Restrict access to the webhook, avoid exposing its URL in client code, and do not forward sensitive messages to a service without the sender’s consent.

## CV and portrait

The included CV PDF is formatted from the education, work, project, contact, and skills information supplied for this portfolio. The portrait artwork is an original initials-based visual, not a photograph; replace `public/assets/profile.svg` with an approved personal photo if desired.
