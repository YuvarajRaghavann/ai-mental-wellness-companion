# AI Mental Wellness Companion

A student-built wellness app with an emotion-aware chat assistant, a journal, mood tracking, meditation tools, and a dashboard.

## Authors

- **Yuvaraj R**
- **Kathirivel S**

See [Contributors](CONTRIBUTORS.md) for project credits.

## Repository layout

- [Frontend](AI-Mental-Wellness/client/): React and Vite.
- [Backend](AI-Mental-Wellness/server/): Express and MongoDB.
- The [nested Vite starter](AI-Mental-Wellness/client/Mental-Wellness-Companion/) is not the frontend used in the instructions below.

## Run locally

Use Node.js 24 with npm and a MongoDB database for development.

1. Copy [`server/.env.example`](AI-Mental-Wellness/server/.env.example) to `AI-Mental-Wellness/server/.env`. Set `MONGO_URI` to your development database. The backend defaults to port 5000. Set the mail variables only if you need to test email features.
2. In one terminal, start the backend from the repository root:

   ```sh
   cd AI-Mental-Wellness/server
   npm ci
   npm run dev
   ```

3. In a second terminal, start the frontend from the repository root:

   ```sh
   cd AI-Mental-Wellness/client
   npm ci
   npm run dev
   ```

Open the local URL printed by Vite.

## Checks and deployment

Run `npm run lint` and `npm run build` from `AI-Mental-Wellness/client`. Use test accounts and dummy data to check signup, login, and journal or mood entries against a development database.

The frontend currently calls `http://localhost:5000` for API requests. A hosted frontend alone is not a working hosted app; production needs a deployed API and a frontend configured to call it.

See [Contributing](CONTRIBUTING.md) and [Security](SECURITY.md). This project is for educational use, not medical advice or crisis care. Do not enter real wellness or personal data into a test deployment.
