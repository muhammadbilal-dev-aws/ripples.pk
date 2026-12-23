# Namecheap cPanel Deployment

This application requires a running Node.js server and MySQL. A static-only
hosting plan cannot run its Next.js API routes or NextAuth login. Confirm the
cPanel account includes **Setup Node.js App** (Passenger) and supports Node.js
18.17 or newer before deployment.

## 1. Create the MySQL database

In cPanel, create a database and database user, then grant the user all required
privileges on that database. Use the complete cPanel-prefixed database and user
names in `DATABASE_URL`. URL-encode any special characters in the password.

## 2. Configure the Node.js application

Create a Node.js application in cPanel with the project directory as its
application root and production mode enabled. Configure these environment
variables in cPanel's application settings; do not put production secrets in
source control:

- `DATABASE_URL`: `mysql://USER:PASSWORD@localhost:3306/DATABASE`
  *(Note for password `]GZ72s-z8V.mXzF5`: The special character `]` must be URL-encoded as `%5D`:)*
  `mysql://eminiwbu_2026:%5DGZ72s-z8V.mXzF5@localhost:3306/eminiwbu_2026`
- `NEXTAUTH_URL`: the exact public HTTPS origin, such as `https://shop.example.com`
- `NEXTAUTH_SECRET`: a long random value (e.g. `f9b4c81a2e7d3f6a8e5b4c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6a7b8c9d0e1f`)
- `ADMIN_USER` and `ADMIN_PASS`: private dashboard credentials (e.g. `admin` / `Eminabadi@2026`)
- `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and
  `CLOUDINARY_API_SECRET` if product image uploads are enabled

The checked-in `.env.example` contains placeholders only. Do not copy real
credentials into it or commit `.env`/`.env.local`.

## 3. Install, migrate, build, and start

Run from the application root using the Node version selected in cPanel:

```sh
npm ci
npm run db:generate
npm run db:deploy
npm run db:seed
npm run build
```

Set the cPanel **Application startup file** to `server.js` (or use the startup command `node server.js` / `npm start`), then restart the application after each deployment. The custom `server.js` automatically binds to the `PORT` provided by Phusion Passenger.

### Existing database tables

Back up an existing database before changing its schema. The initial migration
creates `Product`, `Order`, and `StoreSettings`. If `Product` and `Order` already
exist and have been checked against `prisma/schema.prisma`, baseline the initial
migration instead of running its `CREATE TABLE` statements against those tables:

```sh
npx prisma migrate resolve --applied 20261015000000_initial_backend
npm run db:deploy
```

Only mark it applied after verifying the existing columns match the migration;
otherwise migrate the data/schema deliberately before baseline.

## 4. First-run checks

- Open `/api/health`; it should report `database: connected`.
- Sign in at `/login` with `ADMIN_USER` and `ADMIN_PASS`.
- Save Store Settings, then verify the phone, WhatsApp, social links, and delivery
  fee on the storefront.
- Create a product and combo add-on; confirm public catalog prices update.
- Submit a test order and confirm it appears in `/admin/orders` with the expected
  order mode and total.

The site falls back to its built-in catalogs if product reads fail, but new
orders cannot be recorded in the admin dashboard until MySQL is reachable.