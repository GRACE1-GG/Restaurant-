# Backend (Express + Sequelize)

Instructions:

1. Copy `.env.example` to `.env` and fill in DB credentials and JWT secret.
2. Install dependencies: `pnpm install` from the `backend` folder or from workspace root using `pnpm -w install`.
3. Run migrations (sync models): `pnpm --filter backend run migrate` then `pnpm --filter backend run seed` to add sample data.
4. Start server: `pnpm --filter backend run dev`.

Notes:
- The backend enables CORS for all origins by default in `src/index.js`. For production restrict origins.
- Ensure `.env` has correct DB credentials before running migrations.
