# PlazaDayeuhluhur Next.js

Migration from single-file HTML app to Next.js (React).

## Run

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import the repo in Vercel.
3. Set environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SUPABASE_BUCKET=plaza-images`
4. Deploy.

## Notes
- Data layer uses localStorage fallback.
- Dashboard CRUD + upload route works.
- Supabase bucket `plaza-images` should be public.
- Legacy `index.html` kept as reference only.
