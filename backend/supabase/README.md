# Supabase Admin Backend Setup

All database schema, RLS security policies, storage bucket rules, and seed data live here under `backend/supabase/` (separate from the React frontend in `frontend/`).

## 1. Create a Supabase Project
1. Go to https://supabase.com and create a free project.
2. Open **SQL Editor → New Query**.

## 2. Run Schema & Seed SQL
1. Paste and run **`backend/supabase/schema.sql`**.
   - Creates `admin_users`, `manufacturers`, and `products` tables.
   - Enables Row Level Security (RLS): anyone can **read** the public catalog, ONLY allowlisted admins (`public.is_admin()`) can **create/edit/delete** products, manufacturers, or upload media.
   - Creates public Storage bucket **`naemcon-media`** (5 MB cap, PNG/JPG/WebP/SVG).
2. Paste and run **`backend/supabase/seed.sql`**.
   - Loads the initial 16 catalog SKUs and 6 reference manufacturers safely (`ON CONFLICT DO NOTHING`).

## 3. Create Your Admin Login
1. Go to **Authentication → Users → Add user → Create new user**.
   - Enter your admin email & a strong password (check **Auto Confirm User**).
2. Copy the created user's UUID and run this in **SQL Editor**:
   ```sql
   insert into public.admin_users (user_id, email)
   values ('PASTE-USER-UUID-HERE', 'your-admin@email.com')
   on conflict (user_id) do nothing;
   ```

## 4. Connect the Frontend
1. Open or create `frontend/.env` (copy from `frontend/.env.example`):
   ```env
   VITE_SUPABASE_URL=https://YOUR-PROJECT-REF.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR-PUBLIC-ANON-OR-PUBLISHABLE-KEY
   ```
   > **Security:** Only put the **anon / publishable key** in `frontend/.env`. NEVER put the `service_role` secret key in the frontend.
2. Restart the frontend dev server (`npm run dev` inside `frontend/`).
3. Visit `/admin` — it will automatically switch to **Supabase** mode with secure Email/Password login, live Postgres CRUD, and direct image/logo uploads to Supabase Storage.

## 5. Production (Vercel)
Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project → **Settings → Environment Variables**, and set **Root Directory** to `frontend`.
