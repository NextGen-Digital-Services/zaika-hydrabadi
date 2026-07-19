# Zaikedar Hyderabadi — Restaurant Website

Premium luxury restaurant website + admin-managed review system for **Zaikedar Hyderabadi**. Built with React 18, Vite, Tailwind CSS, Framer Motion, and Supabase.

## Tech Stack
- **Frontend**: React 18, Vite, React Router v6, Tailwind CSS
- **Backend / Database**: Supabase (Postgres, Auth, Storage)
- **Visuals**: Lucide React icons, Playfair Display & Poppins Google Fonts

## Installation & Setup

1. **Clone project dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-public-key
   ```

3. **Database setup**:
   Execute the contents of `supabase/schema.sql` inside your Supabase project's SQL Editor to set up tables and default Nizami items.

4. **Running local development server**:
   ```bash
   npm run dev
   ```

5. **Building for production**:
   ```bash
   npm run build
   ```

## Deploying to Vercel
1. Install Vercel CLI or connect GitHub repository to Vercel.
2. Configure build command: `npm run build` and output directory: `dist`.
3. Put the Environment variables: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` inside the Vercel project configuration panel.
