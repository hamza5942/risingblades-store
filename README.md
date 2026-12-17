# Rising Blades

## Local setup

1. Copy `.env.example` to `.env.local` and set `MONGODB_URI` to your MongoDB Atlas connection string (or a local MongoDB URL).
2. Set `JWT_SECRET` to a random value with at least 32 characters.
3. Install dependencies and start Next.js:

```bash
npm install
npm run dev
```

Create the initial administrator once, while the server is running:

```bash
curl -X POST http://localhost:3000/api/admin/seed
```

The endpoint creates `admin@risingblades.com` with the initial password `12345678` only when the database has no admin accounts. It returns a conflict after an admin exists. You can also run `npm run setup:admin` against the configured database. Sign in at [http://localhost:3000/admin/login](http://localhost:3000/admin/login), then change the initial password in Admin Settings.

The public catalog reads categories, weapons, and banner configuration from the same MongoDB database. It stays empty until you add records in the admin panel.

## Data and uploads

MongoDB stores admin credentials, banner settings, categories, weapons, and uploaded image bytes. Admin image uploads are resized to a maximum of 1600 pixels and converted to WebP before being stored in the `Media` collection. Images are served from `/api/media/[id]`.

## Production

Configure `MONGODB_URI` and a strong `JWT_SECRET` in the deployment environment, then run:

```bash
npm run build
npm run start
```

Admin sessions use the signed, HTTP-only `rb_admin_session` cookie. Admin API writes require a valid session and same-origin request. Customer sign-in remains separate from admin access.
