# Local Classifieds (Next.js + Prisma)

## Setup
```bash
cp .env.example .env      # set DATABASE_URL and AUTH_SECRET (openssl rand -base64 48)
npm install
npx prisma migrate dev --name init
npx prisma db seed        # demo@example.com / DemoPassw0rd!
npm run dev               # http://localhost:3000
```
`npm run typecheck` and `npm run build` for verification. Uploaded images are stored in `UPLOAD_DIR` (outside `public/`) and served through `/api/img/[name]`.

## Security notes
Passwords: bcrypt cost 12. Session: signed JWT in HttpOnly/SameSite=Lax cookie (Secure in production). Every mutation: Origin check + rate limit + Zod. Ownership enforced server-side (403). Uploads: MIME + magic bytes, sharp re-encode to WebP, random names, strict filename regex. Rate limiter is in-memory (use Redis for multi-instance).
