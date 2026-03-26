# Event Registration System

A complete, production-ready Event Registration System built with React, Vite, Tailwind CSS, and Supabase. Dockerized for easy deployment on AWS EC2.

## Features

### Public Side
- **Event Browsing**: View all upcoming events with searching and filtering
- **Event Details**: Date, time, location, capacity, and organizer info
- **Easy Registration**: Simple form with validation and duplicate prevention
- **Capacity Management**: Automatic blocking when events are full

### Admin Side (Protected)
- **Secure Login**: Role-based access via Supabase Auth
- **Dashboard**: Key metrics with charts (Recharts)
- **Event CRUD**: Create, edit, delete events with banner images
- **Registration Management**: Search, filter, and CSV export

## Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Backend | Supabase (PostgreSQL, Auth, RLS) |
| Icons | Lucide React |
| Charts | Recharts |
| Deployment | Docker, Nginx Alpine |

## Quick Start

### 1. Supabase Setup
1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL Editor
3. (Optional) Run `supabase/seed.sql` for sample data

### 2. Local Development
```bash
npm install
cp .env.example .env    # Then add your Supabase credentials
npm run dev
```

### 3. Docker (Production)
```bash
cp .env.example .env    # Add your Supabase credentials
docker compose build
docker compose up -d
```

### 4. Creating an Admin User
1. Sign up via Supabase Auth dashboard
2. In **Table Editor** → `profiles`, set the user's `role` to `admin`

## Environment Variables

| Variable | Description |
|----------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous API key |

## Project Structure
```
├── src/
│   ├── components/    # Reusable UI components
│   ├── pages/         # Public + admin pages
│   ├── layouts/       # Layout wrappers (public & admin)
│   ├── context/       # Auth context provider
│   ├── lib/           # Supabase client
│   └── main.jsx       # App entry point
├── supabase/          # SQL schema + seed data
├── docker/            # Docker nginx config
├── Dockerfile         # Multi-stage production build
├── docker-compose.yml # Container orchestration
├── deploy.sh          # EC2 deployment script
└── DEPLOYMENT.md      # Full deployment guide
```

## Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed Docker-based AWS EC2 deployment instructions.
