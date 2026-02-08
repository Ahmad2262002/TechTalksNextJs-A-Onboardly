# Backend Guide: TechTalks-Onboardly

This guide provides an overview of the backend architecture, database schema, and setup instructions for the `techtalks-onboardly` project.

## 🗄️ Database (MongoDB + Mongoose)

We use **MongoDB** as our primary database, accessed via **Mongoose** for schema validation.

### Connection
The database connection is handled in `lib/db.ts`, which caches the connection to prevent exhausting the connection pool in serverless environments.

### Models (`/models`)
- **User**: Stores user profile and authentication data.
    - `role`: Can be `'user'` or `'admin'`.
    - `companyId`: Links the user to a specific organization.
- **Company**: Represents an organization.
    - `domain`: Used to automatically associate users based on email.
- **Experience**: The core content (Tips, Warnings, etc.).
    - `type`: 'Struggle', 'Warning', 'Tip', 'Expectation vs Reality'.
    - `timePeriod`: 'Week 1', 'Month 1', 'Month 3'.

## 🔐 Authentication (NextAuth v5)

Authentication is managed by **NextAuth.js (v5 Beta)**. which is configured in `auth.ts` and `auth.config.ts`.

- **Providers**: GitHub (currently active), Email (planned).
- **Session**: references the `User` model.
- **RBAC**: User role (`admin` vs `user`) is injected into the session.

## 🌱 Seeding the Database

We have a seed script to populate the database with initial testing data.

### How to Run
You can trigger the seed process via an API route (only in development/test environments).

1. **Option 1: API Route**
   - Start the server: `npm run dev`
   - Visit: `http://localhost:3000/api/seed`
   - Response: `{"message": "Database seeded successfully"}`

2. **Option 2: CLI (Requires `tsx`)**
   ```bash
   npx tsx lib/seed.ts
   ```
   *Note: Ensure `.env.local` contains `MONGODB_URI`.*

## 📂 Key Directories
- `lib/`: Shared utilities (DB, Seeding).
- `models/`: Mongoose schema definitions.
- `app/api/`: Backend API routes.
