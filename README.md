# LifeLink — Health Emergency & Blood Donor Platform

LifeLink connects blood donors, patients, hospitals and blood banks in one place:
live blood stock search, donor search, emergency QR profiles, blood requests,
donation camps and doctor appointments.

**Live site:** https://health-platform-iota-six.vercel.app

> **Demo project:** the donors, blood stock figures, camps, stories and leaderboard
> on the live site are sample data created to show how the platform works.

## Features

**For everyone (no account needed)**
- Blood availability search across blood banks and hospitals, by state, district, blood group and component
- Find care near me
- Blood donation camps, with an option to apply to run a camp
- Donor stories, health guides and health articles
- Donor leaderboard
- Emergency QR page: scanning a member's QR shows only their blood group, allergies and emergency contact
- Support chat with the LifeLink team

**For members (after sign-up)**
- Dashboard with live blood supply per blood group
- Donor search by blood group and town
- Blood donation requests
- Doctor appointments at listed hospitals
- My donations, with certificates
- Profile with personal emergency QR code

**Admin panel** (separate sign-in)
- Manage members, blood requests, appointments, camps, donation records,
  hospitals, doctors, stories, guides, articles and support chat

## Tech stack

| Part | Technology | Hosted on |
|---|---|---|
| Frontend | React 18, Vite, React Router, Axios | Vercel |
| Backend | Node.js, Express | Render |
| Database | MongoDB with Mongoose | MongoDB Atlas |
| Security | JWT login tokens, bcrypt password hashing | |

## Folder structure

```
upload/
├── backend/            Express API (Render builds from this folder)
│   ├── config/         Database connection and settings
│   ├── controllers/    Logic for each feature
│   ├── middleware/     Login checks, error handling, login attempt limit
│   ├── models/         MongoDB schemas
│   ├── routes/         API routes (/api/...)
│   ├── scripts/        createAdmin.js
│   ├── seed/           Sample data
│   ├── utils/          Validation and helpers
│   └── server.js       Entry point
└── frontend/           React app (Vercel builds from this folder)
    ├── public/         Icons, manifest, service worker
    └── src/
        ├── admin/      Admin panel
        ├── api/        Axios setup
        ├── components/ Shared components
        ├── context/    Login state
        ├── lib/        Helpers
        └── pages/      Public and member pages
```

## Running it on your computer

You need Node.js 18 or newer and a MongoDB Atlas connection string.

**1. Backend**
```bash
cd upload/backend
npm install
cp .env.example .env      # then fill in your own values
npm run dev               # starts on http://localhost:5000
```
When the database is empty, sample data is loaded automatically on first start.

**2. Frontend** (in a second terminal)
```bash
cd upload/frontend
npm install
cp .env.example .env
npm run dev               # opens on http://localhost:3000
```

**3. Create an admin account**
```bash
cd upload/backend
node scripts/createAdmin.js "Your Name" you@example.com YourStrongPassword
```
Then sign in at `/admin/login`.

## Environment variables

**Backend** (`upload/backend/.env`, or Render > Environment)

| Name | What it is |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Long random text used to sign login tokens |
| `CLIENT_URL` | Frontend address(es), comma separated |
| `PORT` | Port for local development |
| `SEED_DEMO_PASSWORD` | Optional password for sample donor accounts |

**Frontend** (`upload/frontend/.env`, or Vercel > Environment Variables)

| Name | What it is |
|---|---|
| `VITE_API_URL` | Backend API address, ending in `/api` |

## Deployment

- **Frontend:** Vercel, root directory `upload/frontend`. Updates automatically when `main` changes.
- **Backend:** Render, root directory `upload/backend`.
- **SEO:** each page sets its own title, description and canonical link
  (`src/lib/usePageMeta.js`); `public/robots.txt` and `public/sitemap.xml` are
  served from the site root. After publishing or deleting articles, guides or
  stories, run `npm run sitemap` in `upload/frontend` and commit the new sitemap.
- The backend is on Render's free plan, so it sleeps when idle. The first request
  after a quiet period can take up to a minute.
