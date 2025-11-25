# Restaurant & Hotel Management (starter)

This workspace contains a frontend (React + Vite) and backend (Node + Express + Sequelize) starter scaffold for a restaurant/hotel management system.

Folders:
- `frontend/` - Vite + React app
- `backend/` - Express API with Sequelize (MySQL)

See each package README for setup and development commands.

Next steps:
1. Install pnpm if you don't have it: https://pnpm.io/
2. From workspace root run `pnpm -w install` to install dependencies for both packages.

Running both packages in development:

- Install dependencies for all packages:

```powershell
pnpm -w install
```

- Start backend (from root):

```powershell
pnpm --filter backend run dev
```

- Start frontend (from root):

```powershell
pnpm --filter frontend run dev
```

Open the frontend at the URL printed by Vite (usually http://localhost:5173) and the backend at http://localhost:5000.
