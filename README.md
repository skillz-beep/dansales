# DANSales Website

A responsive Next.js vehicle sales website for DANSales in Kigali, Rwanda.

**Brand:** Connect. Buy. Grow.

## Hosting

The production target is Cloudflare Workers using the OpenNext Cloudflare adapter.

- Worker name: `dansales`
- Workers.dev URL: `https://dansales.dansonskillz.workers.dev`
- Build command: `npm install && npm run deploy` (or use the configured Workers Builds workflow)
- The former Render deployment can remain available as a fallback until the Cloudflare deployment has been checked.

## Local development

```bash
npm install
cp .env.example .env.local
npm run dev
```

For Windows PowerShell use `npm.cmd` where required.

Set the four Supabase variables in `.env.local` using the Supabase project URL and publishable key. Never use a Supabase service-role key in the browser or in this repository.

## Cloudflare development

- `npm run dev` — regular Next.js development server.
- `npm run preview` — builds and previews using the Cloudflare Workers runtime.
- `npm run deploy` — builds and deploys to the Cloudflare Worker.
- `npm run cf-typegen` — generate Cloudflare environment types.

The Wrangler config sets the Supabase URL and publishable key as public values. The publishable key is designed for use in browsers; database authorization is enforced by Supabase Row Level Security.

## Supabase backend

The project uses the existing Supabase project for:

- `public.vehicles` — vehicle details, prices, photos, publishing status and availability.
- `public.enquiries` — customer enquiries from the public website.
- `vehicle-images` Storage bucket — public delivery for vehicle photos; upload, update and delete operations are restricted to administrator accounts.

Row Level Security is enabled on both database tables. Public visitors can only read published and available vehicles and submit enquiries. Accounts with `app_metadata.role = admin` can manage all vehicles and view/update enquiries.

## Admin portal

Open `/admin` on the live website. An administrator can:

- Sign in with Supabase email/password authentication.
- Add, edit and delete vehicle listings.
- Upload multiple JPG, PNG or WEBP photos (up to 10 MB each).
- Set prices, vehicle specifications and descriptions.
- Publish/unpublish vehicles and mark them available, reserved or sold.
- View customer enquiries and update their status.

### Create the first administrator

1. In Supabase, open **Authentication → Users** and create the administrator account.
2. In **SQL Editor**, assign the administrator role to the exact account email:

```sql
update auth.users
set raw_app_meta_data =
  coalesce(raw_app_meta_data, '{}'::jsonb) || '{"role":"admin"}'::jsonb
where lower(email) = lower('ADMIN_EMAIL');
```

3. Sign out and sign in again so the new administrator role is included in the JWT.

Do not assign the role through user-editable metadata. The admin interface checks the role and the database/storage policies enforce it independently.

## Main files

- `app/page.tsx` — public homepage
- `app/admin/page.tsx` — admin route
- `app/components/AdminDashboard.tsx` — protected admin user interface and vehicle uploader
- `app/components/VehicleInventory.tsx` — public vehicle listings
- `app/components/VehicleEnquiryForm.tsx` — customer enquiry form
- `app/api/vehicles/route.ts` — public inventory endpoint
- `app/api/enquiries/route.ts` — enquiry submission endpoint
- `lib/supabase/browser.ts` — browser Supabase client
- `wrangler.jsonc` — Cloudflare Workers configuration
- `open-next.config.ts` — OpenNext Cloudflare adapter configuration

## Business contact

- Phone / WhatsApp: +250 791 831 378
- Location: KK 6 Ave, Kigali, Rwanda
- Hours: Monday–Saturday, 8 AM–6 PM
