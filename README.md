# LifeFlow Blood Bank Management System

LifeFlow is a full-stack blood bank management dashboard with donor, inventory, hospital, blood request, donation camp, appointment and donation-history modules.

The dashboard also includes operational reports, CSV exports, organization settings, inventory thresholds, notification preferences, security preferences and local application-data controls.

## Technology

- React 19 + Vite
- Tailwind CSS
- Express 5
- MongoDB + Mongoose
- JWT authentication and bcrypt password hashing
- Chart and icon libraries

## Local setup

### Demo administrator login

Use these credentials on the LifeFlow sign-in screen:

- **Email:** `admin@lifeflow.org`
- **Password:** `LifeFlow@123`

The demo administrator is created automatically when the backend starts. Change the password and remove this account in production.

### 1. Backend

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

Configure `MONGO_URI` in `backend/.env`. Start MongoDB locally or use a MongoDB Atlas connection string. The API runs at `http://localhost:5000`.

If MongoDB is not available during development, the API starts in temporary in-memory mode. Memory data resets when the server restarts.

### 2. Frontend

```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

Open `http://localhost:5173`, then create an account or sign in.

## API

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- CRUD routes: `/api/donors`, `/api/inventory`, `/api/requests`, `/api/camps`, `/api/appointments`, `/api/donations`, `/api/hospitals`

All CRUD and profile routes require `Authorization: Bearer <token>`.

## Validation

```powershell
cd backend
npm test

cd ../frontend
npm run lint
npm run build
```

## Deployment

- Set `MONGO_URI` and a strong random `JWT_SECRET` in the backend environment.
- Set backend `CLIENT_URL` to `https://lifeflow-blood-bank-vert.vercel.app` (the deployed frontend origin, without a trailing slash or dashboard path).
- Set frontend `VITE_API_URL` to the deployed backend URL including `/api` (for this project, `https://lifeflow-blood-bank-drz0.onrender.com/api`).
- Configure `VITE_API_URL` in the frontend host before building, then redeploy after changing it. It is embedded in the built frontend.
- Build the frontend with `npm run build` and serve `frontend/dist` through a static host or CDN.
